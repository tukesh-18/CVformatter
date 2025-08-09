import React from 'react';
import { Mail, Phone, MapPin, Calendar, Globe, User, Briefcase, GraduationCap, Star, Heart } from 'lucide-react';

const CVComponent = ({ resumedata }) => {
  const getFieldValue = (field) => {
    return field && field !== '' && field !== undefined && field !== null ? field : 'N/A';
  };

  // Handle cases where resumedata might be undefined or null
  if (!resumedata) {
    return (
      <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-lg overflow-hidden p-8">
        <div className="text-center text-gray-500">No resume data available</div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-lg overflow-hidden">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-amber-900 to-amber-800 text-white p-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-1">
              {getFieldValue(resumedata.header?.Name)}
            </h1>
            <h2 className="text-lg text-amber-200 mb-3">
              {getFieldValue(resumedata.header?.['Job Title'])}
            </h2>
          </div>
          <div className="text-right">
            <div className="text-amber-200 font-semibold mb-2">Candidate Registration Form</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-gradient-to-b from-amber-50 to-white">
        {/* Personal Information Table */}
        <div className="p-8">
          <div className="grid grid-cols-1 gap-0 border border-amber-800">
            {/* Personal Details Rows */}
            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Title (Dr, Mr, Mrs, Ms, Other)
              </div>
              <div className="bg-amber-100 p-3">
                {getFieldValue('Mr.')}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                First Name
              </div>
              <div className="bg-white p-3">
                {getFieldValue(resumedata.header?.Name?.split(' ')[0])}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Last Name
              </div>
              <div className="bg-amber-100 p-3">
                {getFieldValue(resumedata.header?.Name?.split(' ').slice(1).join(' '))}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Preferred Gender Pronouns
              </div>
              <div className="bg-white p-3">
                {getFieldValue('He/him')}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Marital Status
              </div>
              <div className="bg-amber-100 p-3">
                {getFieldValue(resumedata.personal_details?.['Marital Status'])}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Job Title
              </div>
              <div className="bg-white p-3">
                {getFieldValue(resumedata.header?.['Job Title'])}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Date of Birth
              </div>
              <div className="bg-amber-100 p-3">
                {getFieldValue(resumedata.personal_details?.DOB)}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Email address
              </div>
              <div className="bg-white p-3">
                {getFieldValue('r.coj89@gmail.com')}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Mobile Telephone Number
              </div>
              <div className="bg-amber-100 p-3">
                {getFieldValue('00393281534255')}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Address
              </div>
              <div className="bg-white p-3">
                {getFieldValue('Mihai Viteazul street, Chisinau, Moldova')}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Desired annual salary
              </div>
              <div className="bg-amber-100 p-3">
                {getFieldValue('Competitive with the market offers')}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Nationality
              </div>
              <div className="bg-white p-3">
                {getFieldValue(resumedata.personal_details?.Nationality)}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Languages Spoken
              </div>
              <div className="bg-amber-100 p-3">
                {resumedata.personal_details?.Languages?.length ? 
                  resumedata.personal_details.Languages.join(', ') : 
                  'N/A'
                }
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                UTR Number if Self-Employed
              </div>
              <div className="bg-white p-3">
                {getFieldValue('')}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Do you have a current DBS?
              </div>
              <div className="bg-amber-100 p-3">
                {getFieldValue('yes')}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Do you have a criminal record?
              </div>
              <div className="bg-white p-3">
                {getFieldValue('no')}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Do you have a driving licence?
              </div>
              <div className="bg-amber-100 p-3">
                {getFieldValue('yes')}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Is your licence clean?
              </div>
              <div className="bg-white p-3">
                {getFieldValue('yes')}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Happy to work in a residence with pets?
              </div>
              <div className="bg-amber-100 p-3">
                {getFieldValue('yes')}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Do you have any pets?
              </div>
              <div className="bg-white p-3">
                {getFieldValue('no')}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Preferred work location
              </div>
              <div className="bg-amber-100 p-3">
                {getFieldValue('The Middle East / Europe')}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Willing to travel?
              </div>
              <div className="bg-white p-3">
                {getFieldValue('yes')}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Current notice period
              </div>
              <div className="bg-amber-100 p-3">
                {getFieldValue('No notice period')}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Live in or out positions preferred?
              </div>
              <div className="bg-white p-3">
                {getFieldValue('Live in')}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Gender
              </div>
              <div className="bg-amber-100 p-3">
                {getFieldValue('Male')}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Do you have legal proof of right to work in the UK?
              </div>
              <div className="bg-white p-3">
                {getFieldValue('TBC')}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Do you have any dependants
              </div>
              <div className="bg-amber-100 p-3">
                {getFieldValue('no')}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                National Insurance Number
              </div>
              <div className="bg-white p-3">
                {getFieldValue('2005004094299')}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Do you smoke/vape?
              </div>
              <div className="bg-amber-100 p-3">
                {getFieldValue('no')}
              </div>
            </div>

            {/* Emergency Contact Details Header */}
            <div className="bg-amber-900 text-white p-3 font-bold text-center border-b border-amber-800">
              Emergency Contact Details
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Name
              </div>
              <div className="bg-white p-3">
                {getFieldValue('Adrian')}
              </div>
            </div>

            <div className="grid grid-cols-2 border-b border-amber-800">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Telephone
              </div>
              <div className="bg-amber-100 p-3">
                {getFieldValue('0033698049503')}
              </div>
            </div>

            <div className="grid grid-cols-2">
              <div className="bg-amber-900 text-white p-3 font-semibold border-r border-amber-800">
                Relationship to Candidate
              </div>
              <div className="bg-white p-3">
                {getFieldValue('First-degree relative')}
              </div>
            </div>
          </div>

        /* Certification */
                  <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded">
                    <div className="flex items-start gap-2">
                      <div className="w-4 h-4 border border-amber-800 mt-1 flex items-center justify-center text-xs">
                        ✓
                      </div>
                      <div>
                        <p className="font-semibold text-amber-900">
                          I hereby certify that the above information is true and correct to the best of my knowledge
                        </p>
                        <p className="text-amber-700 mt-2">
                          Dated: {new Date().toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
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
  );
};

export default CVComponent;