const Navbar = () => {
    return (
        <header
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 50,
                padding: "14px 28px",
                background: "rgba(10, 10, 14, 0.80)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                borderBottom: "1px solid rgba(255,255,255,0.07)",
                display: "flex",
                alignItems: "flex-start",
            }}
        >
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span
                    style={{
                        fontFamily: "'Inter', 'Segoe UI', sans-serif",
                        fontSize: "22px",
                        fontWeight: 800,
                        letterSpacing: "-0.5px",
                        color: "#ffffff",
                        lineHeight: 1,
                    }}
                >
                    Path
                    <span
                        style={{
                            background: "linear-gradient(135deg, #818cf8 0%, #6366f1 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                        }}
                    >
                        Wise
                    </span>
                </span>
                <span
                    style={{
                        fontFamily: "'Inter', 'Segoe UI', sans-serif",
                        fontSize: "10px",
                        fontWeight: 500,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "rgba(148, 163, 184, 0.75)",
                        lineHeight: 1,
                    }}
                >
                    AI Learning Assistant
                </span>
            </div>
        </header>
    );
};

export default Navbar;
