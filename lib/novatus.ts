export type Item = { id?: string; l: string; s: string; p: number };

export type Service = {
  n: string;
  c: string;
  bg: string;
  f: string;
  ph: string;
  type: "pre" | "bill";
  sub?: string[];
  items?: Item[];
  bill?: { name: string; per: string; amt: number; fee: number };
  billItemId?: string;
};

export const rp = (n: number) => "Rp" + Math.round(n).toLocaleString("id-ID");

export const SVC: Record<string, Service> = {
  pulsa: {
    n: "Pulsa",
    c: "#14140F",
    bg: "#E6EEFF",
    f: "Nomor HP",
    ph: "0812 3456 7890",
    type: "pre",
    items: [5, 10, 20, 25, 50, 100, 150, 200].map((v) => ({ l: rp(v * 1000), s: "Semua operator", p: v * 1000 + 1500 })),
  },
  data: {
    n: "Paket Data",
    c: "#7C4DFF",
    bg: "#F0EAFF",
    f: "Nomor HP",
    ph: "0812 3456 7890",
    type: "pre",
    items: [
      ["5 GB", "30 hari", 25000],
      ["12 GB", "30 hari", 50000],
      ["25 GB", "30 hari", 85000],
      ["50 GB", "30 hari", 125000],
      ["Unlimited Harian", "7 hari", 35000],
      ["100 GB", "30 hari", 199000],
    ].map(([l, s, p]) => ({ l: String(l), s: String(s), p: Number(p) })),
  },
  pln: {
    n: "Token PLN",
    c: "#F59F00",
    bg: "#FFF4DB",
    f: "Nomor Meter / ID Pelanggan",
    ph: "5123 4567 8901",
    type: "pre",
    items: [20, 50, 100, 200, 500, 1000].map((v) => ({ l: rp(v * 1000), s: "Token listrik", p: v * 1000 + 2500 })),
  },
  plnpasca: {
    n: "Tagihan PLN",
    c: "#E8590C",
    bg: "#FFEBDD",
    f: "ID Pelanggan",
    ph: "5300 1234 5678",
    type: "bill",
    bill: { name: "BUDI SANTOSO", per: "November 2026", amt: 487350, fee: 2500 },
  },
  bpjs: {
    n: "BPJS Kesehatan",
    c: "#12B886",
    bg: "#DDF7EE",
    f: "Nomor VA Keluarga",
    ph: "8888 8012 3456 7890",
    type: "bill",
    bill: { name: "SITI RAHMA (3 org)", per: "Desember 2026", amt: 105000, fee: 2500 },
  },
  pdam: {
    n: "PDAM",
    c: "#1098AD",
    bg: "#DDF4F8",
    f: "ID Pelanggan PDAM",
    ph: "0012 3456",
    type: "bill",
    bill: { name: "AGUS WIJAYA", per: "November 2026", amt: 132800, fee: 2500 },
  },
  ewallet: {
    n: "E-Wallet",
    c: "#0CA678",
    bg: "#DCF5EC",
    f: "Nomor HP Terdaftar",
    ph: "0812 3456 7890",
    type: "pre",
    sub: ["GoPay", "OVO", "DANA", "ShopeePay"],
    items: [20, 50, 100, 200, 300, 500].map((v) => ({ l: rp(v * 1000), s: "Saldo", p: v * 1000 + 1000 })),
  },
  game: {
    n: "Voucher Game",
    c: "#D6336C",
    bg: "#FDE4EE",
    f: "User ID (Zone ID)",
    ph: "12345678 (1234)",
    type: "pre",
    sub: ["Mobile Legends", "Free Fire", "PUBG Mobile", "Genshin Impact"],
    items: [
      ["86 Diamonds", "", 22000],
      ["172 Diamonds", "", 44000],
      ["257 Diamonds", "", 65000],
      ["514 Diamonds", "", 129000],
      ["Weekly Pass", "", 28500],
      ["Starlight", "", 149000],
    ].map(([l, s, p]) => ({ l: String(l), s: "Instan", p: Number(p) })),
  },
  internet: {
    n: "Internet",
    c: "#3B5BDB",
    bg: "#E5EAFF",
    f: "ID Pelanggan",
    ph: "1220 0034 5678",
    type: "bill",
    sub: ["IndiHome", "Biznet", "First Media", "MyRepublic"],
    bill: { name: "DEWI LESTARI", per: "Desember 2026", amt: 345000, fee: 2500 },
  },
  tv: {
    n: "TV Kabel",
    c: "#495057",
    bg: "#ECEEF1",
    f: "Nomor Pelanggan",
    ph: "4012 3456 78",
    type: "bill",
    sub: ["Transvision", "-Vision", "Nex Parabola"],
    bill: { name: "RUDI HARTONO", per: "Desember 2026", amt: 189000, fee: 2500 },
  },
};

export const PAY = [{ g: "QRIS", items: [{ id: "qris", n: "QRIS", d: "Semua e-wallet & m-banking", fee: 0 }] }];

export type Order = {
  svc: string;
  svcName: string;
  sub: string | null;
  num: string;
  item: string;
  price: number;
  fee: number;
  cust: string | null;
  id: string;
  pay: { id: string; n: string; fee: number };
  disc: number;
  total: number;
  created: number;
  paid: number;
  email?: string;
  itemId?: string;
  status?: string;
};

export function getOrder(): Order | null {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(localStorage.getItem("bn_order") || "null") as Order | null;
  } catch {
    return null;
  }
}

export function setOrder(order: Order) {
  localStorage.setItem("bn_order", JSON.stringify(order));
}

export const DEMO: Order = {
  svc: "pln",
  svcName: "Token PLN",
  sub: null,
  num: "5123 4567 8901",
  item: "Rp100.000",
  price: 102500,
  fee: 0,
  cust: null,
  id: "LNS482910375",
  pay: { id: "qris", n: "QRIS", fee: 0 },
  disc: 10250,
  total: 92250,
  created: Date.now(),
  paid: Date.now(),
};
