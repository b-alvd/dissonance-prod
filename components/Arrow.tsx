/** Flèche « mène à », dessinée (Montserrat n'a pas de belle flèche). Prend la couleur du texte. */
export default function Arrow({ size = 12 }: { size?: number }) {
  return (
    <svg className="arrow" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}
