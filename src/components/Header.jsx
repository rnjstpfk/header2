import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import "./brand-header.css";

/* === 이미지 리소스 === */
import TopStripImg from "../assets/topbar/popup_slide.png"; // 상단 얇은 이미지 바
import LogoImg     from "../assets/logo/LOGO DESIGN.png";   // 중앙 로고 이미지

/* 오른쪽 아이콘 */
import IcSearch from "../assets/icons/seach_icon.png";
import IcUser   from "../assets/icons/mypage_icon.png";
import IcBag    from "../assets/icons/cart.png";
import IcCaret  from "../assets/icons/Vector 4.png"; // ask 옆 화살표

/* 메인 메뉴 예시 (호버 시 서브 드롭다운 내려오는 버전) */
const MAIN = [
  { label: "Main menu", subs: ["Sub menu", "Sub menu", "Sub menu", "Sub menu"] },
  { label: "Main menu", subs: ["Sub menu", "Sub menu", "Sub menu"] },
  { label: "Main menu", subs: ["Sub menu", "Sub menu", "Sub menu", "Sub menu"] },
  { label: "Main menu", subs: ["Sub menu", "Sub menu"] },
  { label: "Main menu", subs: ["Sub menu", "Sub menu", "Sub menu"] },
  { label: "Main menu", subs: ["Sub menu", "Sub menu", "Sub menu"] },
];

export default function BrandHeader() {
  const [askOpen, setAskOpen] = useState(false);
  const askRef = useRef(null);

  /* ▶ 검색 오버레이 상태 */
  const [searchOpen, setSearchOpen] = useState(false);
  const searchBoxRef = useRef(null);

  useEffect(() => {
    const onClickAway = (e) => {
      if (askRef.current && !askRef.current.contains(e.target)) setAskOpen(false);
      if (searchOpen && searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    const onEscape = (e) => {
      if (e.key === "Escape") {
        setAskOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener("click", onClickAway);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("click", onClickAway);
      document.removeEventListener("keydown", onEscape);
    };
  }, [searchOpen]);

  return (
    <header className="bh">
      {/* 상단 얇은 이미지 바 */}
      <div className="bh-topstrip" role="presentation">
        <img src={TopStripImg} alt="" />
      </div>

      {/* 로고/유틸 바 */}
      <div className="bh-bar container">
        <div className="bh-left">
          <p>관심상품 0개</p>
        </div>

        {/* 중앙 로고 이미지 */}
        <NavLink to="/" className="bh-logo" aria-label="홈">
          <img src={LogoImg} alt="LOGO DESIGN" />
        </NavLink>

        {/* 오른쪽 유틸/아이콘 */}
        <div className="bh-right">
          <NavLink to="/signup" className="bh-util">회원가입</NavLink>
          <NavLink to="/login" className="bh-util">로그인</NavLink>
          <NavLink to="/orders" className="bh-util">주문조회</NavLink>
          <NavLink to="/recent" className="bh-util">최근본상품</NavLink>

          {/* ask 드롭다운 */}
          <div className="bh-ask" ref={askRef}>
            <button
              className="bh-ask-btn"
              aria-expanded={askOpen}
              aria-haspopup="menu"
              onClick={(e) => { e.stopPropagation(); setAskOpen(v => !v); }}
            >
              ask
              <img src={IcCaret} alt="" className={`bh-caret ${askOpen ? "open" : ""}`} />
            </button>

            {askOpen && (
              <div className="bh-ask-menu" role="menu">
                <NavLink to="/notice" className="bh-ask-item" role="menuitem">notice</NavLink>
                <NavLink to="/review" className="bh-ask-item" role="menuitem">review</NavLink>
                <NavLink to="/qna"    className="bh-ask-item" role="menuitem">Q&amp;A</NavLink>
              </div>
            )}
          </div>

          {/* 검색/마이페이지/장바구니 아이콘 (검색은 오버레이 열기) */}
          <NavLink
            to="/search"
            className="bh-icon1"
            aria-label="검색"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setSearchOpen(true); }}
          >
            <img src={IcSearch} alt="" />
          </NavLink>
          <NavLink to="/mypage" className="bh-icon2" aria-label="마이페이지">
            <img src={IcUser} alt="" />
          </NavLink>
          <NavLink to="/cart" className="bh-icon3" aria-label="장바구니">
            <img src={IcBag} alt="" />
          </NavLink>
        </div>
      </div>

      {/* 메인 내비게이션 (중앙, 호버 시 아래로 드롭다운) */}
      <nav className="bh-nav" aria-label="메인 메뉴">
        <ul className="bh-menu container">
          {MAIN.map((m, i) => (
            <li className="bh-item" key={i}>
              <a href="#" className="bh-link">{m.label}</a>
              <div className="bh-dropdown" role="menu">
                {m.subs.map((s, j) => (
                  <a href="#" className="bh-drop-link" role="menuitem" key={j}>{s}</a>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </nav>

      {/* ▼ 검색 오버레이 (기존 화면 위에 반투명 흰 배경 + 중앙 라인 검색바) */}
      <div className={`bh-ol ${searchOpen ? "open" : ""}`} aria-hidden={!searchOpen}>
        <div className="bh-ol-bg" />
        <div
          className="bh-ol-center"
          ref={searchBoxRef}
          onClick={(e)=>e.stopPropagation()}
          role="dialog"
          aria-modal="true"
        >
          <input
            type="text"
            className="bh-ol-input"
            placeholder=""
            autoFocus={searchOpen}
          />
          <button className="bh-ol-btn" type="button" aria-label="검색">
            <img src={IcSearch} alt="" />
          </button>
        </div>
      </div>
    </header>
  );
}
