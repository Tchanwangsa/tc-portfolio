interface LogoProps {
  dark?: boolean;
  bare?: boolean;
  className?: string;
}

export function Logo({ dark, bare, className }: LogoProps) {
  if (bare) {
    return (
      <svg
        width="74"
        height="74"
        viewBox="0 0 74 74"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <path
          d="M12.5254 24.3464L9.25 18.5L64.75 18.6772L61.479 24.3464H36.9579L24.6531 45.9604L21.3778 40.114L30.3187 24.3464H12.5254Z"
          fill="white"
        />
        <path
          d="M27.5744 50.6553L39.7022 29.0413H58.5727L52.184 40.114H45.9258L48.8201 35.0975H42.8005L33.8242 50.6553L36.9579 56.0867L42.8005 45.9604H48.8201L36.9579 66.6L27.5744 50.6553Z"
          fill="white"
        />
      </svg>
    );
  }

  if (dark) {
    return (
      <svg
        width="74"
        height="74"
        viewBox="0 0 74 74"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <circle cx="37" cy="37" r="37" fill="#454545" />
        <path
          d="M12.5254 24.3464L9.25 18.5L64.75 18.6772L61.479 24.3464H36.9579L24.6531 45.9604L21.3778 40.114L30.3187 24.3464H12.5254Z"
          fill="white"
        />
        <path
          d="M27.5744 50.6553L39.7022 29.0413H58.5727L52.184 40.114H45.9258L48.8201 35.0975H42.8005L33.8242 50.6553L36.9579 56.0867L42.8005 45.9604H48.8201L36.9579 66.6L27.5744 50.6553Z"
          fill="white"
        />
      </svg>
    );
  }

  return (
    <svg
      width="74"
      height="74"
      viewBox="0 0 74 74"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle
        cx="37"
        cy="37"
        r="36.25"
        fill="white"
        stroke="#454545"
        strokeWidth="1.5"
      />
      <path
        d="M12.5254 24.3464L9.25 18.5L64.75 18.6772L61.479 24.3464H36.9579L24.6531 45.9604L21.3778 40.114L30.3187 24.3464H12.5254Z"
        fill="#454545"
      />
      <path
        d="M27.5744 50.6553L39.7022 29.0413H58.5727L52.184 40.114H45.9258L48.8201 35.0975H42.8005L33.8242 50.6553L36.9579 56.0867L42.8005 45.9604H48.8201L36.9579 66.6L27.5744 50.6553Z"
        fill="#454545"
      />
    </svg>
  );
}
