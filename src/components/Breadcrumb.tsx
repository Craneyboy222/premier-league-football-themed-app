import React from 'react';
import { ChevronRightIcon } from '@heroicons/react/solid';
import PropTypes from 'prop-types';

interface BreadcrumbProps {
  paths: { name: string; href: string }[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ paths }) => {
  return (
    <nav className="flex" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-4">
        {paths.map((path, index) => (
          <li key={path.href} className="flex items-center">
            <a href={path.href} className="text-sm font-medium text-gray-500 hover:text-gray-700">
              {path.name}
            </a>
            {index < paths.length - 1 && (
              <ChevronRightIcon className="w-5 h-5 text-gray-400 ml-4" aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

Breadcrumb.propTypes = {
  paths: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default Breadcrumb;