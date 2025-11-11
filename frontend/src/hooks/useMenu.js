import { useState } from 'react';

export const useMenu = () => {
  const [anchor, setAnchor] = useState(null);

  const handleOpen = (event) => {
    setAnchor(event.currentTarget);
  };

  const handleClose = () => {
    setAnchor(null);
  };

  return {
    anchor,
    open: Boolean(anchor),
    handleOpen,
    handleClose,
  };
};

