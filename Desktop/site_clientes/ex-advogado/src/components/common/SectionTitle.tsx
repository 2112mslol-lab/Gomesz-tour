interface SectionTitleProps {
  title: string;
  subtitle?: string;
  alignment?: "left" | "center";
  light?: boolean;
}

const SectionTitle = ({ title, subtitle, alignment = "center", light = false }: SectionTitleProps) => {
  return (
    <div className={`mb-12 md:mb-16 ${alignment === "center" ? "text-center" : "text-left"}`}>
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4 ${light ? "text-primary-foreground" : "text-foreground"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg max-w-2xl ${alignment === "center" ? "mx-auto" : ""} ${light ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
          {subtitle}
        </p>
      )}
      <div className={`mt-4 h-1 w-20 bg-gold rounded-full ${alignment === "center" ? "mx-auto" : ""}`} />
    </div>
  );
};

export default SectionTitle;
