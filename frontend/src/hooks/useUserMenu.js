import { useMenu } from "./useMenu";
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

export const useUserMenu = () => {
  const { logout } = useUser();
  const navigate = useNavigate();
  const { anchor, open, handleOpen, handleClose } = useMenu();

  const handleMenuClick = (option) => {
    handleClose();

    switch (option) {
      case "logout":
        logout();
        break;
      case "profile":
        // Si llegamos a hacer el profile, estoy serviria... Parece que no va a haberlo igual. 
        // navigate('/perfil');
        break;
      case "orders":
        navigate("/mis-pedidos");
        break;
      default:
        break;
    }
  };

  return {
    menuProps: {
      anchorEl: anchor,
      open,
      onClose: handleClose,
    },
    handleOpen,
    handleMenuClick,
  };
};
