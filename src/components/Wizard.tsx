import React, { useState } from 'react';
import Stepper from './Stepper';

interface WizardProps {
  steps: { title: string; content: React.ReactNode }[];
}

const Wizard: React.FC<WizardProps> = ({ steps }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const goToNextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const goToPreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div>
      <Stepper steps={steps.map(step => step.title)} currentStep={currentStep} />
      <div className="mt-4">
        {steps[currentStep].content}
      </div>
      <div className="flex justify-between mt-4">
        <button onClick={goToPreviousStep} disabled={currentStep === 0} className="btn">
          Previous
        </button>
        <button onClick={goToNextStep} disabled={currentStep === steps.length - 1} className="btn">
          Next
        </button>
      </div>
    </div>
  );
};

export default Wizard;
