// Modal.jsx
import { useEffect } from "react";

const Modal = ({ isOpen, onClose, title, children }) => {
  // useEffect(() => {
  //   function handleKeyDown(e) {
  //     if (e.key === "Escape") {
  //       onClose();
  //     }
  //   }

  //   window.addEventListener("keydown", handleKeyDown);

  //   return () => {
  //     window.removeEventListener("keydown", handleKeyDown);
  //   };
  // }, [onClose]);

  if (!isOpen) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2>{title}</h2>

        {children}

        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default Modal;

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    width: "400px",
  },
};
