import * as React from 'react';

interface EmailTemplateProps {
  firstName: string;
  context: string;
}

export function EmailTemplate({ firstName, context }: EmailTemplateProps) {
  return (
    <div>
      <h1>Welcome, {firstName}!</h1>
      <p>You have successfully signed up for our newsletter.</p>
      <p>{context}</p>
    </div>
  );
}
