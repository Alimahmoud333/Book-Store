import { createContext, useContext, useState } from "react";

const ModalContext = createContext(null);

export const useModal = () => useContext(ModalContext);

export default function ModalProvider({ children }) {
  const [show, setShow] = useState(false);

  const [title, setTitle] = useState("");

  const [content, setContent] = useState(null);

  function showModal(modalTitle, modalContent) {
    setTitle(modalTitle);
    setContent(modalContent);
    setShow(true);
  }

  function closeModal() {
    setShow(false);
  }

  return (
    <ModalContext.Provider
      value={{
        showModal,
        closeModal,
      }}>
      {children}

      {show && (
        <>
          <div className="modal fade show d-block" tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">{title}</h5>

                  <button className="btn-close" onClick={closeModal} />
                </div>

                <div className="modal-body">{content}</div>
              </div>
            </div>
          </div>

          <div className="modal-backdrop fade show" onClick={closeModal} />
        </>
      )}
    </ModalContext.Provider>
  );
}
