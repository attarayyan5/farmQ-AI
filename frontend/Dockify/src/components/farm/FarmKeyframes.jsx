// Renders once per page. If you'd rather not inject a <style> tag at runtime,
// move these three keyframes into your global index.css instead and delete this file.
export default function FarmKeyframes() {
  return (
    <style>{`
      @keyframes fadeUp   { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes slideDown{ from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes scaleIn  { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
    `}</style>
  );
}
