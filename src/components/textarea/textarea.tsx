import React from 'react';
interface CodeEditorProps {
  value: string;
  onChange: React.ChangeEventHandler<HTMLTextAreaElement>;
  readOnly?: boolean; 
}

const CodeEditor: React.FC<CodeEditorProps> = ({ value, onChange, readOnly = false }) => {
  return (
    <textarea
      className="
        w-full h-80 p-4 font-mono text-sm bg-gray-800 text-green-400
        border border-gray-700 rounded-lg shadow-inner
        focus:outline-none focus:ring-2 focus:ring-blue-500
        resize-y overflow-auto
      "
      value={value}
      onChange={onChange}
      readOnly={readOnly}
      spellCheck="false" 
      autoCorrect="off" 
      autoCapitalize="off" 
      placeholder="Write your code here..."
    />
  );
};

export default CodeEditor;
