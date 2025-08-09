import { useState } from 'react';
import FileUploadComponent from './FileUpload.jsx';
import Resume from './Resume.jsx';
import CVComponent from './CVComponent.jsx';

const ResumeProcessor = () => {
  const [resumeData, setResumeData] = useState(null);

  return (
    <div className="p-4">
      {/* FileUploadComponent always visible */}
      {!resumeData && <FileUploadComponent setResumeData={setResumeData} />}

      {/* Show ResumeTemplate after resumeData is received */}
      {resumeData && (
        <div className="mt-6">
          <Resume data={resumeData} />
        </div>
      )}

      {resumeData && (
        <div className="mt-6">
          <CVComponent resumedata={resumeData} />
        </div>
      )}

    </div>
  );
};

export default ResumeProcessor;
