import React from 'react'
//import jsPDF from "jspdf";
//import html2canvas from "html2canvas";
import { Document, Packer, Paragraph, TextRun } from "docx";
//import { saveAs } from "file-saver";

const Resume = ({data}) => {

    const formatDate = (dateString) => {
        if (!dateString || dateString === "Present") return dateString;

        const months = {
            "January": "Jan", "February": "Feb", "March": "Mar", "April": "Apr",
            "May": "May", "June": "Jun", "July": "Jul", "August": "Aug",
            "September": "Sep", "October": "Oct", "November": "Nov", "December": "Dec"
        };

        return dateString.replace(
            /\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/g,
            (match) => months[match] || match.substring(0, 3)
        );
    };
    return (
        <div id="cv-preview" className="max-w-4xl mx-auto bg-white p-8 font-sans text-sm leading-relaxed">
            {/* Contact */}
            <div className="border-b-2 border-blue-900 pb-4 mb-6 text-center">
                <h1 className="text-blue-900 font-bold text-lg mb-1">
                    {data.contact?.["Company"]}
                </h1>
                <p className="text-blue-900 text-sm">
                    {data.contact?.["Website"]}
                </p>
                <p className="text-blue-900 text-sm">
                    Telephone: {data.contact?.["Telephone"]}
                </p>
            </div>
            {/* Header */}
            <div className="text-center mb-6">
                <h1 className="text-4xl font-bold text-black mb-2">{data.header?.["Name"]}</h1>
                <h2 className="text-2xl text-gray-700 font-semibold">{data.header?.["Job Title"]}</h2>
            </div>


            {/* Photo */}
            <div className="mb-6 flex justify-center">
                <img
                    src="/public/Radu cojocaru.jpg"
                    alt="Professional"
                    className="w-40 h-48 object-cover border border-gray-300"
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = '/fallback-image.png';
                    }}
                />
            </div>

            {/* Personal Details */}
            <div className="mb-8">
                <div className="space-y-2 text-sm text-center max-w-md mx-auto">
                    <p><strong>Nationality:</strong> {data.personal_details?.Nationality}</p>
                    <p>
                        <strong>Languages:</strong>{" "}
                        {Array.isArray(data.personal_details?.Languages)
                            ? data.personal_details.Languages.join(', ')
                            : data.personal_details?.Languages || "N/A"}
                    </p>
                    <p><strong>Date of Birth:</strong> {data.personal_details?.DOB}</p>
                    <p><strong>Marital Status:</strong> {data.personal_details?.['Marital Status']}</p>
                    <p className="font-semibold">{data.personal_details?.Smoker}</p>
                    <p className="font-semibold">{data.personal_details?.['Driving Licence']}</p>
                </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 gap-8">
                <div>
                    {/* Profile */}
                    {data.profile && (
                        <div className="mb-6">
                            <h3 className="text-lg font-bold mb-3 text-black">Profile</h3>
                            <p className="text-justify leading-relaxed">
                                {typeof data.profile === 'object'
                                    ? Object.values(data.profile)[0]
                                    : data.profile}
                            </p>
                        </div>
                    )}


                    {/* Experience */}
                    {data.experience && (
                        <div className="mb-6">
                            <h3 className="text-lg font-bold mb-3 text-black">Experience</h3>
                            {data.experience.map((exp, index) => (
                                <div key={index} className="mb-4">
                                    <div className="flex justify-between items-start mb-2">
                                        <p className="font-semibold text-black">{formatDate?.(exp.Date)}</p>
                                        <div className="text-right ml-4">
                                            <p className="font-bold text-black">{exp.Company}</p>
                                            <p className="italic text-black">{exp["Job Title"]}</p>
                                        </div>
                                    </div>
                                    <ul className="list-disc ml-4 space-y-1">
                                        {exp.Responsibilities?.map((r, i) => (
                                            <li key={i} className="text-justify">{r}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Education */}
                    {data.education && (
                        <div className="mb-6">
                            <h3 className="text-lg font-bold mb-3 text-black">Education</h3>
                            {data.education.map((edu, index) => (
                                <div key={index} className="mb-2">
                                    <div className="flex justify-between items-start">
                                        <p className="font-semibold">{edu.Date}</p>
                                        <div className="text-right ml-4">
                                            <p className="font-bold">{edu.Institution}</p>
                                            <p className="italic">{edu.Degree}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Key Skills */}
                    {console.log("Key Skills:", data.keySkills)};

                    {data.skills && data.skills.length > 0 && (
                        <div className="mb-6">
                            <h3 className="text-lg font-bold mb-3 text-black">Key Skills</h3>
                            <ul className="list-disc ml-4 space-y-1">
                                {data.skills.map((skill, index) => (
                                    <li key={index} className="text-black">{skill}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Interests */}
                    {data.interests && (
                        <div>
                            <h3 className="text-lg font-bold mb-3 text-black">Interests</h3>
                            <ul className="list-disc ml-4 space-y-1">
                                {data.interests.map((i, idx) => <li key={idx}>{i}</li>)}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
            
            <div className="bg-amber-900 text-amber-200 p-6 text-center text-sm">
        <div className="mb-2">
          <span className="font-semibold">Exclusive Household Staff Ltd</span>
        </div>
        <div>
          52 Grosvenor Gardens, London, SW1W 0AU<br/>
          www.exclusivehouseholdstaff.com Telephone: 020 3538 7050 Director: Mr J S Pittman<br/>
          Registered in England and Wales 7654175
        </div>
      </div>


        </div>
    )
}

export default Resume;
