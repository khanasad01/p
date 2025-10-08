import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, XCircle, Eye, FileText } from 'lucide-react';

const VerificationDemo: React.FC = () => {
  const [selectedExample, setSelectedExample] = useState(0);

  const examples = [
    {
      type: 'Misleading Claim',
      content: 'Breaking: Scientists discover that drinking 8 glasses of water daily is harmful to health',
      accuracy: 'red',
      score: 15,
      explanation: 'This claim contradicts established medical consensus. While excessive water intake can be harmful, 8 glasses daily is within safe limits for most people.',
      sources: ['Mayo Clinic', 'Harvard Health', 'WHO Guidelines'],
      flags: ['Contradicts medical consensus', 'No credible sources cited', 'Sensationalist language']
    },
    {
      type: 'Partially True',
      content: 'Study shows coffee consumption reduces risk of diabetes by 50%',
      accuracy: 'yellow',
      score: 65,
      explanation: 'Coffee consumption is associated with reduced diabetes risk, but the 50% figure is from a single study and not representative of the broader research.',
      sources: ['American Diabetes Association', 'Harvard T.H. Chan School'],
      flags: ['Cherry-picked statistics', 'Overgeneralized findings']
    },
    {
      type: 'Verified True',
      content: 'WHO declares COVID-19 pandemic officially over as of May 2023',
      accuracy: 'green',
      score: 95,
      explanation: 'This statement is accurate. WHO Director-General announced the end of the COVID-19 public health emergency on May 5, 2023.',
      sources: ['WHO Official Statement', 'Reuters', 'Associated Press'],
      flags: ['Verified by multiple sources', 'Official announcement']
    }
  ];

  const current = examples[selectedExample];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            See TruthNet in Action
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Experience real-time verification with explainable AI insights. 
            Click through examples to see how we detect and explain misinformation.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Example Selector */}
          <div className="flex flex-wrap gap-4 mb-8 justify-center">
            {examples.map((example, index) => (
              <button
                key={index}
                onClick={() => setSelectedExample(index)}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  selectedExample === index
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-slate-700 hover:bg-blue-50 border border-slate-200'
                }`}
              >
                {example.type}
              </button>
            ))}
          </div>

          {/* Verification Result */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className={`p-6 ${
              current.accuracy === 'red' ? 'bg-red-50 border-l-4 border-red-500' :
              current.accuracy === 'yellow' ? 'bg-yellow-50 border-l-4 border-yellow-500' :
              'bg-green-50 border-l-4 border-green-500'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  {current.accuracy === 'red' && <XCircle className="w-8 h-8 text-red-500 mr-3" />}
                  {current.accuracy === 'yellow' && <AlertTriangle className="w-8 h-8 text-yellow-500 mr-3" />}
                  {current.accuracy === 'green' && <CheckCircle className="w-8 h-8 text-green-500 mr-3" />}
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">
                      Truth Score: {current.score}%
                    </h3>
                    <p className={`font-medium ${
                      current.accuracy === 'red' ? 'text-red-600' :
                      current.accuracy === 'yellow' ? 'text-yellow-600' :
                      'text-green-600'
                    }`}>
                      {current.accuracy === 'red' ? 'Likely False' :
                       current.accuracy === 'yellow' ? 'Partially True' :
                       'Verified True'}
                    </p>
                  </div>
                </div>
                <div className={`w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold ${
                  current.accuracy === 'red' ? 'bg-red-100 text-red-600' :
                  current.accuracy === 'yellow' ? 'bg-yellow-100 text-yellow-600' :
                  'bg-green-100 text-green-600'
                }`}>
                  {current.score}%
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-slate-900 mb-3 flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  Analyzed Content
                </h4>
                <div className="bg-slate-100 rounded-lg p-4 italic text-slate-700">
                  "{current.content}"
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-lg font-semibold text-slate-900 mb-3 flex items-center">
                  <Eye className="w-5 h-5 mr-2" />
                  AI Explanation
                </h4>
                <p className="text-slate-700 leading-relaxed">
                  {current.explanation}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-lg font-semibold text-slate-900 mb-3">
                    Detection Flags
                  </h4>
                  <ul className="space-y-2">
                    {current.flags.map((flag, index) => (
                      <li key={index} className="flex items-center text-slate-600">
                        <div className={`w-2 h-2 rounded-full mr-3 ${
                          current.accuracy === 'red' ? 'bg-red-500' :
                          current.accuracy === 'yellow' ? 'bg-yellow-500' :
                          'bg-green-500'
                        }`}></div>
                        {flag}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-slate-900 mb-3">
                    Verified Sources
                  </h4>
                  <ul className="space-y-2">
                    {current.sources.map((source, index) => (
                      <li key={index} className="flex items-center text-slate-600">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        {source}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VerificationDemo;