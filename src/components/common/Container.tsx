import React from 'react';

interface ContainerProps {
  narrow?: boolean;
  className?: string;
  children: React.ReactNode;
}

export const Container: React.FC<ContainerProps> = ({
  narrow = false,
  className = '',
  children,
}) => {
  const classes = ['container', narrow ? 'container--narrow' : '', className]
    .filter(Boolean)
    .join(' ');
  return <div className={classes}>{children}</div>;
};
