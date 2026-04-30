interface SpinnerProps {
  size?: 'small' | 'medium' | 'large';
  withPulse?: boolean;
}

export const Spinner = ({ size = 'medium', withPulse = false }: SpinnerProps) => {
  const getSizeClasses = () => {
    switch (size) {
      case 'small':
        return 'w-5 h-5';
      case 'medium':
        return 'w-8 h-8';
      case 'large':
        return 'w-12 h-12';
      default:
        return 'w-8 h-8';
    }
  };

  return (
    <div className={`${withPulse ? 'animate-pulse' : ''} flex items-center justify-center`}>
      <div className={`${getSizeClasses()} border-4 border-t-donghua-blue border-r-donghua-blue/30 border-b-donghua-blue/10 border-l-donghua-blue/60 rounded-full animate-spin`}></div>
    </div>
  );
};
