import "./MetaModal.css";
import React, { useRef, useEffect, useState } from "react";
import cx from "classnames";
import { motion, AnimatePresence } from "framer-motion";
import { RemoveScroll } from "react-remove-scroll";
import { MdClose } from "react-icons/md";
import Modal from "@mui/material/Modal"

export default function MetaModal(props) {
  const { isVisible, setIsVisible, className, zIndex, onAfterOpen } = props;

  const modalRef = useRef(null);
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  useEffect(() => {
    function close(e) {
      if (e.keyCode === 27 && setIsVisible) {
        setIsVisible(false);
      }
    }
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [setIsVisible]);

  useEffect(() => {
    if (typeof onAfterOpen === "function") onAfterOpen();
  }, [onAfterOpen]);

  const fadeVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"  
      aria-describedby="modal-modal-description"
    >
      {isVisible && (
        <div
          className="MetaModal"
        >
          <div className="MetaModal-content">
              <div className={cx("MetaModal-body")} ref={modalRef}>
                {props.children}
              </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
