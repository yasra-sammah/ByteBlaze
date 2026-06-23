
const Nav = () => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-lg fixed z-10">
                <div className="flex-1">
                    <a className="btn btn-ghost text-xl font-bold normal-case text-secondary gap-0">Byte<span className="text-primary font-bold">Blaze</span></a>
                </div>
                <div className="flex ">
                    <ul className="menu menu-horizontal px-1 ">
                    <li><a>Home</a></li>
                    <li><a>Blogs</a></li>
                    <li><a>Bookmarks</a></li>

                    <div>
                    <label className="toggle text-base-content mt-1">
                        <input type="checkbox" value="synthwave" className="theme-controller" />

                        <svg aria-label="sun" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></g></svg>

                        <svg aria-label="moon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></g></svg>

                        </label>
                    </div>
                    </ul>
                </div>
                </div>
        </div>
    );
};

export default Nav;