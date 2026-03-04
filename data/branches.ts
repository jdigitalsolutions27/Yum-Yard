export type Branch = {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  mapUrl: string;
};

export const branches: Branch[] = [
  {
    id: "tacloban-downtown",
    name: "Yum Yard Downtown",
    address: "123 P. Burgos Street, Downtown Tacloban City, Leyte 6500",
    phone: "+63 917 845 1320",
    hours: "Mon-Sun | 10:00 AM - 10:00 PM",
    mapUrl: "https://maps.google.com/?q=123+P.+Burgos+Street+Tacloban+City"
  }
];
