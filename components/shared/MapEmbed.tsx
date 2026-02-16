export default function MapEmbed() {
  return (
    <div className="w-full h-[400px] rounded-2xl overflow-hidden border border-border">
      <iframe
        src="https://maps.google.com/maps?q=Bugolobi,Kampala&t=&z=15&ie=UTF8&iwloc=&output=embed"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Kampala Elite Stays Location"
      />
    </div>
  );
}
