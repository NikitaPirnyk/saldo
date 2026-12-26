import { ICON_PATHS } from './iconPaths.js';

export default function Icon({ name, size = 20, stroke = 1.8, className = '', ...rest }) {
  return (
    <svg
      className={'icon ' + className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
      dangerouslySetInnerHTML={{ __html: ICON_PATHS[name] || ICON_PATHS.info }}
    />
  );
}
