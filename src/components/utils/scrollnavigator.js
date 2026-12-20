import { useNavigate } from 'react-router-dom';

// Hook for section navigation
export const useSectionNavigator = () => {
  const navigate = useNavigate();

  const scrollToSection = (sectionId, e) => {

    if (e) {
      e.preventDefault();
    }

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }

  };

  return { scrollToSection };
};
