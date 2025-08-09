import fs from "fs";
import path from "path";
import mammoth from "mammoth";
import XLSX from "xlsx";
import { OpenAI } from "openai";
import PDFParser from "pdf2json";

const extractPdfText = (filePath) => {
    return new Promise((resolve, reject) => {
        const pdfParser = new PDFParser();

        pdfParser.on("pdfParser_dataError", (errData) => reject(new Error(errData.parserError)));

        pdfParser.on("pdfParser_dataReady", (pdfData) => {
            try {
                let pagesText = pdfData.Pages.map(page => {
                    const sorted = page.Texts.sort((a, b) => {
                        if (a.y === b.y) return a.x - b.x;
                        return a.y - b.y;
                    });

                    let currentY = null;
                    let line = "";
                    let lines = [];

                    sorted.forEach((textObj, index) => {
                        const y = textObj.y.toFixed(2);
                        const text = decodeURIComponent(textObj.R[0].T);

                        if (currentY !== null && Math.abs(y - currentY) > 0.5) {
                            lines.push(line.trim());
                            line = text;
                        } else {
                            if (line) {
                                const prev = sorted[index - 1];
                                if (prev && (textObj.x - prev.x) > 1.0) {
                                    line += " ";
                                }
                            }
                            line += text;
                        }
                        currentY = y;
                    });

                    if (line) lines.push(line.trim());

                    return lines.join("\n");
                }).join("\n\n");

                resolve(pagesText.trim());
            } catch (err) {
                reject(err);
            }
        });

        pdfParser.loadPDF(filePath);
    });
};

const UploadController = async (req, res) => {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    // Handle multiple files uploaded via multer.fields()
    const resumeFile = req.files?.file?.[0];
    const photoFile = req.files?.photo?.[0]; // optional

    if (!resumeFile) return res.status(400).json({ error: "No resume file uploaded" });

    const ext = path.extname(resumeFile.originalname).toLowerCase();
    const filePath = path.resolve(resumeFile.path);

    try {
        let content = "";

        if (ext === ".pdf") {
            content = await extractPdfText(filePath);
            console.log("DEBUG - Raw text length:", content.length);
            console.log("DEBUG - First 300 chars:", content.slice(0, 300));
        } else if (ext === ".docx") {
            const data = await mammoth.extractRawText({ path: filePath });
            content = data.value;
        } else if (ext === ".xlsx" || ext === ".xls") {
            const workbook = XLSX.readFile(filePath);
            const sheet = workbook.Sheets[workbook.SheetNames[0]];
            content = XLSX.utils.sheet_to_csv(sheet);
        } else {
            return res.status(400).json({ error: "Unsupported file type" });
        }

        console.log("Received file:", resumeFile.originalname, "Saved as:", resumeFile.path);
        console.log("Extracted content preview:", content.trim().substring(0, 200));

        // Clean up resume file after processing
        fs.unlinkSync(filePath);

        // Optional: handle photo file (e.g., save or upload elsewhere)
        if (photoFile) {
            console.log("Photo uploaded:", photoFile.originalname, "Saved as:", photoFile.path);
            // You may want to upload it to cloud storage or keep its path
            // For now, just remove it after logging
            fs.unlinkSync(path.resolve(photoFile.path));
        }

        // Build GPT-4 prompt with the resume text (same as your original prompt)
        const prompt = `
For each section (header, personal_details, profile, experience, education, skills, interests), 
search the entire resume text and populate it if the information exists anywhere. 
Do not leave it empty if relevant data is present. 
If a section is truly missing, return an empty array ([]) or empty string ("").
Responsibilities: Extract exactly 3–4 of the most relevant and impactful points for each role.
Treat "Additional Qualifications", "Hobbies", "Sports", or similar as possible sources for interests.
Treat any list of institutions, courses, or certifications as Education.

- header:
    - Name
    - Job Title
    - Professional Photo
- personal_details:
    - Nationality
    - Languages
    - DOB
    - Marital Status
- profile:
    - Professional Summary
- experience (Array of objects):
    - Job Title
    - Company
    - Date
    - Responsibilities (as bullet points, exactly 3–4 points, selected as the most relevant and impactful from the original text)
- education (Array of objects):
    - Degree
    - Institution
    - Date
- skills (Array of strings)
- interests (Array of strings)

Formatting Instructions:
1. Dates in short format (e.g., Jan 2022)
2. Capitalize job titles
3. Replace "I am responsible for" → "Responsible for"
4. Remove age, dependants, etc.
5. Use professional tone
6. Responsibilities must have exactly 3–4 points per job.
7. Ensure all other fields are filled if present in the resume.

Resume content:
${content.trim().slice(0, 8000)}

Respond with valid, minified JSON only. Do not include triple backticks, markdown, or explanation. Just output the JSON object starting with { and ending with }.
`;

        try {
            const completion = await openai.chat.completions.create({
                model: "gpt-4",
                messages: [{ role: "user", content: prompt }],
                temperature: 0.3,
            });

            const formattedJson = completion.choices[0].message.content;

            res.status(200).json({
                message: "Resume processed with GPT-4",
                raw: content.trim(),
                formatted: formattedJson,
                photoUploaded: !!photoFile,
            });
        } catch (err) {
            console.error("GPT-4 error:", err.message);
            res.status(500).json({ error: "Failed to process resume with GPT-4" });
        }
    } catch (err) {
        console.error("File processing error:", err);
        return res.status(500).json({ error: "Error processing file" });
    }
};

export default UploadController;
