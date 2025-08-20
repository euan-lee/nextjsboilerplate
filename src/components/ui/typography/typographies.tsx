import React from "react";

interface TypographyProps {
  children: React.ReactNode;
  className?: string;
}

// H1
export const TypographyH1 = ({ children, className = "" }: TypographyProps) => (
  <h1
    className={`scroll-m-20 pb-4 text-4xl font-bold tracking-tight first:mt-0 ${className}`}>
    {children}
  </h1>
);

// H2
export const TypographyH2 = ({ children, className = "" }: TypographyProps) => (
  <h2
    className={`scroll-m-20 pb-2 text-3xl font-semibold tracking-tight first:mt-0 ${className}`}>
    {children}
  </h2>
);

// H3
export const TypographyH3 = ({ children, className = "" }: TypographyProps) => (
  <h3
    className={`scroll-m-20 pb-1 text-2xl font-semibold tracking-tight first:mt-0 ${className}`}>
    {children}
  </h3>
);

// H4
export const TypographyH4 = ({ children, className = "" }: TypographyProps) => (
  <h4
    className={`scroll-m-20 pb-1 text-xl font-semibold tracking-tight first:mt-0 ${className}`}>
    {children}
  </h4>
);

// H5
export const TypographyH5 = ({ children, className = "" }: TypographyProps) => (
  <h5
    className={`scroll-m-20 pb-1 text-lg font-medium tracking-tight first:mt-0 ${className}`}>
    {children}
  </h5>
);

// H6
export const TypographyH6 = ({ children, className = "" }: TypographyProps) => (
  <h6
    className={`scroll-m-20 pb-1 text-base font-medium tracking-tight first:mt-0 ${className}`}>
    {children}
  </h6>
);

// Paragraph
export const Paragraph = ({ children, className = "" }: TypographyProps) => (
  <p className={`leading-7 text-base text-gray-700 ${className}`}>{children}</p>
);

// Small text
export const SmallText = ({ children, className = "" }: TypographyProps) => (
  <small className={`text-sm text-gray-500 ${className}`}>{children}</small>
);
