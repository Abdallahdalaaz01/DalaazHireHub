import React, { createContext, useState } from 'react';

export const ApplicationsContext = createContext();

export const ApplicationsProvider = ({ children }) => {
  const [applications, setApplications] = useState([]);

  const addApplication = (job, name, email, resume) => {
    const newApp = {
      id: (applications.length + 1).toString(),
      jobTitle: job.title,
      jobId: job.id,
      name,
      email,
      resume,
      status: 'Pending',
    };
    setApplications([...applications, newApp]);
  };

  return (
    <ApplicationsContext.Provider value={{ applications, addApplication }}>
      {children}
    </ApplicationsContext.Provider>
  );
};
