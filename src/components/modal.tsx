import ReactDOM from "react-dom";
const Modal = ({ onClose, isOpen, children }: any) => {

    if (!isOpen) return null;

    return ReactDOM.createPortal(<div className="main-container" onClick={onClose}>
        <div className="content-container" onClick={(e) => e.stopPropagation()}>
            {children}
        </div>
    </div>, document.body)
}

export default Modal