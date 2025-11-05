import { cn } from '../lib/utils';

interface SlickArrowButtonProps {
  direction: 'left' | 'right';
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  isAbsolute?: boolean; // new prop
}

const arrowPaths = {
  left: 'M8.00004 12.6666L3.33337 7.99998M3.33337 7.99998L8.00004 3.33331M3.33337 7.99998H12.6667',
  right: 'M3.33337 7.99998H12.6667M12.6667 7.99998L8.00004 3.33331M12.6667 7.99998L8.00004 12.6666',
};

const SlickArrowButton = ({
  direction,
  className,
  onClick,
  disabled,
  isAbsolute = true, // default is true for overlay arrows
}: SlickArrowButtonProps) => {
  const isLeft = direction === 'left';

  return (
    <button
      aria-label={`${isLeft ? 'Previous' : 'Next'} slide`}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'hidden sm:flex w-8 h-8 p-[10px] justify-center items-center gap-[10px] rounded-full border border-secondary-a5 bg-primary-c1 shadow-sm before:content-none',
        'hover:border-interaction-hover-border hover:bg-interaction-hover-bg hover:shadow-sm',
        'focus:border-primary-a2 focus:shadow-[0_0_3px_3px_var(--color-interaction-focus)] focus:outline-none',
        'disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-secondary-a5 disabled:hover:bg-primary-c1',
        isAbsolute && 'absolute top-1/2 -translate-y-1/2 z-10', // apply absolute positioning only if needed
        isLeft && isAbsolute && 'left-0',
        !isLeft && isAbsolute && 'right-0',
        className
      )}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
      >
        <path
          d={isLeft ? arrowPaths.left : arrowPaths.right}
          stroke="#364248"
          strokeWidth="1.33"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
};

export default SlickArrowButton;
