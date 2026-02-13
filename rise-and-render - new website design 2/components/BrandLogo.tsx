
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

interface BrandLogoProps {
  className?: string;
}

const BrandLogo: React.FC<BrandLogoProps> = ({ className = "" }) => {
  return (
    <div className={`${className} select-none`}>
       <img 
         src="/logo.png" 
         alt="Rise + Render" 
         className="h-full w-auto object-contain" 
       />
    </div>
  );
};

export default BrandLogo;
