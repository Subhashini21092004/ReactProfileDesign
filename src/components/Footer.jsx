import { useNavigate, useLocation } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";

function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  const pages = [
    { path: "/", step: 1 },
    { path: "/signup", step: 2 },
    { path: "/login", step: 3 },
    { path: "/profile", step: 4 },
  ];

  const currentIndex = pages.findIndex(
    (page) => page.path === location.pathname,
  );

  const step = currentIndex + 1;
  const totalSteps = pages.length;

  const goNext = () => {
    const nextIndex = (currentIndex + 1) % totalSteps;
    navigate(pages[nextIndex].path);
  };

  const goPrev = () => {
    const prevIndex = (currentIndex - 1 + totalSteps) % totalSteps;
    navigate(pages[prevIndex].path);
  };

  return (
    <div className="footer">
      <FaHome onClick={() => navigate("/")} />

      <IoChevronBack onClick={goPrev} />

      <span>
        {step} of {totalSteps}
      </span>

      <IoChevronForward onClick={goNext} />
    </div>
  );
}

export default Footer;
