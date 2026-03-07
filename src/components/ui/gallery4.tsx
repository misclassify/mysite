export interface Gallery4Item {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
}

export interface Gallery4Props {
  title?: string;
  items: Gallery4Item[];
}

const Gallery4 = ({
  title = "Projects",
  items,
}: Gallery4Props) => {
  return (
    <section style={{ padding: "120px 24px", maxWidth: "1200px", margin: "0 auto" }}>
      <div style={{ marginBottom: "3rem" }}>
        <h2
          style={{
            fontFamily: "'Luckiest Guy', cursive",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 400,
            letterSpacing: "0.02em",
            color: "#7B9BF4",
            marginBottom: "0.5rem",
          }}
        >
          {title}
        </h2>
        <div
          style={{
            width: "60px",
            height: "3px",
            backgroundColor: "rgba(255,255,255,0.15)",
          }}
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
          gap: "24px",
        }}
      >
        {items.map((item) => (
          <a
            key={item.id}
            href={item.href}
            className="group"
            style={{
              display: "block",
              overflow: "hidden",
              borderRadius: "12px",
              border: "1px solid var(--border)",
              backgroundColor: "var(--card)",
              transition: "border-color 0.3s, transform 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#7B9BF4";
              e.currentTarget.style.transform = "translateY(-4px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <div style={{ aspectRatio: "1", overflow: "hidden" }}>
              <img
                src={item.image}
                alt={item.title}
                className="transition-transform duration-300 group-hover:scale-105"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{ padding: "20px" }}>
              <div style={{ fontSize: "18px", fontWeight: 600, color: "#7B9BF4", marginBottom: "8px" }}>
                {item.title}
              </div>
              <div style={{ fontSize: "14px", lineHeight: 1.6, color: "var(--muted-foreground)" }}>
                {item.description}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export { Gallery4 };
