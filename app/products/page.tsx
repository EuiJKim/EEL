import { createClient } from '@/lib/supabase/server';
import WorksPageClient from './WorksPageClient';

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const cat = category || 'furniture';

  const supabase = await createClient();

  const [{ data: products }, { data: allImages }, { data: allSpecs }] =
    await Promise.all([
      supabase
        .from('products')
        .select('id, index, name, subtitle, description, glow, accent, gradient')
        .order('index', { ascending: true }),
      supabase
        .from('product_images')
        .select('id, product_id, url, sort_order')
        .order('sort_order', { ascending: true }),
      supabase
        .from('product_specs')
        .select('id, product_id, label, value, sort_order')
        .order('sort_order', { ascending: true }),
    ]);

  // Override table-first images: 1.jpg=thumbnail(greentable3), 2-5=detail(greentable1-4)
  const otherImages = (allImages ?? []).filter(
    (img) => img.product_id !== 'table-first' && img.product_id !== 'table-second' && img.product_id !== 'acrylic-blue-leg' && img.product_id !== 'cabinet-black'
  );
  const tableFirstImages = [
    { id: 9901, product_id: 'table-first', url: '/products/table-first/1.jpg', sort_order: 0 }, // greentable3 — thumbnail
    { id: 9902, product_id: 'table-first', url: '/products/table-first/2.jpg', sort_order: 1 }, // greentable1
    { id: 9903, product_id: 'table-first', url: '/products/table-first/3.jpg', sort_order: 2 }, // greentable2
    { id: 9904, product_id: 'table-first', url: '/products/table-first/1.jpg', sort_order: 3 }, // greentable3
    { id: 9905, product_id: 'table-first', url: '/products/table-first/4.jpg', sort_order: 4 }, // greentable4
  ];
  const tableSecondImages = [
    { id: 9911, product_id: 'table-second', url: '/products/table-second/1.jpg', sort_order: 0 }, // thumbnail — cabinet1
    { id: 9912, product_id: 'table-second', url: '/products/table-second/1.jpg', sort_order: 1 }, // cabinet1
    { id: 9913, product_id: 'table-second', url: '/products/table-second/2.jpg', sort_order: 2 }, // cabinet2
    { id: 9914, product_id: 'table-second', url: '/products/table-second/3.jpg', sort_order: 3 }, // cabinet3
    { id: 9915, product_id: 'table-second', url: '/products/table-second/4.jpg', sort_order: 4 }, // cabinet4
    { id: 9916, product_id: 'table-second', url: '/products/table-second/5.jpg', sort_order: 5 }, // cabinet5
  ];
  const acrylicImages = [
    { id: 9921, product_id: 'acrylic-blue-leg', url: '/products/acrylic-blue-leg/1.jpg', sort_order: 0 }, // thumbnail — acrylictable3
    { id: 9922, product_id: 'acrylic-blue-leg', url: '/products/acrylic-blue-leg/2.jpg', sort_order: 1 }, // acrylictable1
    { id: 9923, product_id: 'acrylic-blue-leg', url: '/products/acrylic-blue-leg/3.jpg', sort_order: 2 }, // acrylictable2
    { id: 9924, product_id: 'acrylic-blue-leg', url: '/products/acrylic-blue-leg/4.jpg', sort_order: 3 }, // acrylictable3
  ];
  const cabinetBlackImages = [
    { id: 9931, product_id: 'cabinet-black', url: '/products/cabinet-black/1.jpg', sort_order: 0 }, // thumbnail — table2
    { id: 9932, product_id: 'cabinet-black', url: '/products/cabinet-black/2.jpg', sort_order: 1 }, // table2
    { id: 9933, product_id: 'cabinet-black', url: '/products/cabinet-black/3.jpg', sort_order: 2 }, // table3
    { id: 9934, product_id: 'cabinet-black', url: '/products/cabinet-black/4.jpg', sort_order: 3 }, // table1
    { id: 9935, product_id: 'cabinet-black', url: '/products/cabinet-black/5.jpg', sort_order: 4 }, // table4
    { id: 9936, product_id: 'cabinet-black', url: '/products/cabinet-black/6.jpg', sort_order: 5 }, // table5
    { id: 9937, product_id: 'cabinet-black', url: '/products/cabinet-black/7.jpg', sort_order: 6 }, // table6
  ];
  const tileTableImages = [
    { id: 9941, product_id: 'tile-table', url: '/products/tile-table/1.jpg', sort_order: 0 }, // thumbnail — tiletable2
    { id: 9942, product_id: 'tile-table', url: '/products/tile-table/2.jpg', sort_order: 1 }, // tiletable1
    { id: 9943, product_id: 'tile-table', url: '/products/tile-table/3.jpg', sort_order: 2 }, // tiletable2
    { id: 9944, product_id: 'tile-table', url: '/products/tile-table/4.jpg', sort_order: 3 }, // tiletable3
  ];
  const deepGreenImages = [
    { id: 9960, product_id: 'deep-green-table', url: '/products/deep-green-table/deepgreen1.jpg', sort_order: 0 }, // thumbnail
    { id: 9961, product_id: 'deep-green-table', url: '/products/deep-green-table/deepgreen1.jpg', sort_order: 1 },
    { id: 9962, product_id: 'deep-green-table', url: '/products/deep-green-table/deepgreen2.jpg', sort_order: 2 },
    { id: 9963, product_id: 'deep-green-table', url: '/products/deep-green-table/deepgreen3.jpg', sort_order: 3 },
    { id: 9964, product_id: 'deep-green-table', url: '/products/deep-green-table/deepgreen4.jpg', sort_order: 4 },
    { id: 9965, product_id: 'deep-green-table', url: '/products/deep-green-table/deepgreen5.jpg', sort_order: 5 },
    { id: 9966, product_id: 'deep-green-table', url: '/products/deep-green-table/deepgreen6.jpg', sort_order: 6 },
    { id: 9967, product_id: 'deep-green-table', url: '/products/deep-green-table/deepgreen7.jpg', sort_order: 7 },
    { id: 9968, product_id: 'deep-green-table', url: '/products/deep-green-table/deepgreen8.jpg', sort_order: 8 },
    { id: 9969, product_id: 'deep-green-table', url: '/products/deep-green-table/deepgreen9.jpg', sort_order: 9 },
  ];
  const blackTableImages = [
    { id: 9970, product_id: 'black-table', url: '/products/black-table/blacktable1.jpg', sort_order: 0 }, // thumbnail
    { id: 9971, product_id: 'black-table', url: '/products/black-table/blacktable1.jpg', sort_order: 1 },
    { id: 9972, product_id: 'black-table', url: '/products/black-table/blacktable2.jpg', sort_order: 2 },
    { id: 9973, product_id: 'black-table', url: '/products/black-table/blacktable3.jpg', sort_order: 3 },
    { id: 9974, product_id: 'black-table', url: '/products/black-table/blacktable4.jpg', sort_order: 4 },
    { id: 9975, product_id: 'black-table', url: '/products/black-table/blacktable5.jpg', sort_order: 5 },
  ];
  const whiteTableImages = [
    { id: 9946, product_id: 'white-table', url: '/products/white-table/1.jpg', sort_order: 0 }, // thumbnail — whitetable3
    { id: 9947, product_id: 'white-table', url: '/products/white-table/2.jpg', sort_order: 1 }, // whitetable1
    { id: 9948, product_id: 'white-table', url: '/products/white-table/3.jpg', sort_order: 2 }, // whitetable2
    { id: 9949, product_id: 'white-table', url: '/products/white-table/4.jpg', sort_order: 3 }, // whitetable3
    { id: 9950, product_id: 'white-table', url: '/products/white-table/5.jpg', sort_order: 4 }, // whitetable4
    { id: 9951, product_id: 'white-table', url: '/products/white-table/6.jpg', sort_order: 5 }, // whitetable5
    { id: 9952, product_id: 'white-table', url: '/products/white-table/7.jpg', sort_order: 6 }, // whitetable6
    { id: 9953, product_id: 'white-table', url: '/products/white-table/8.jpg', sort_order: 7 }, // whitetable7
    { id: 9954, product_id: 'white-table', url: '/products/white-table/9.jpg', sort_order: 8 }, // whitetable8
  ];
  const objectImages = [
    { id: 9951, product_id: 'object-1', url: '/products/object-1/1.jpg', sort_order: 0 },
    { id: 9952, product_id: 'object-2', url: '/products/object-2/1.jpg', sort_order: 0 },
    { id: 9953, product_id: 'object-3', url: '/products/object-3/1.jpg', sort_order: 0 },
    { id: 9954, product_id: 'object-4', url: '/products/object-4/1.jpg', sort_order: 0 },
    { id: 9955, product_id: 'object-5',  url: '/products/object-5/1.jpg',  sort_order: 0 },
    { id: 9956, product_id: 'object-6',  url: '/products/object-6/1.jpg',  sort_order: 0 },
    { id: 9957, product_id: 'object-7',  url: '/products/object-7/1.jpg',  sort_order: 0 },
    { id: 9958, product_id: 'object-8',  url: '/products/object-8/1.jpg',  sort_order: 0 },
    { id: 9959, product_id: 'object-9',  url: '/products/object-9/1.jpg',  sort_order: 0 },
    { id: 9960, product_id: 'object-10', url: '/products/object-10/1.jpg', sort_order: 0 },
    { id: 9961, product_id: 'object-11', url: '/products/object-11/1.jpg', sort_order: 0 },
    { id: 9961, product_id: 'object-11', url: '/products/object-11/2.jpg', sort_order: 1 },
    { id: 9962, product_id: 'object-12', url: '/products/object-12/1.jpg', sort_order: 0 },
    { id: 9962, product_id: 'object-12', url: '/products/object-12/2.jpg', sort_order: 1 },
    { id: 9963, product_id: 'object-13', url: '/products/object-13/1.jpg', sort_order: 0 },
    { id: 9964, product_id: 'object-14', url: '/products/object-14/1.jpg', sort_order: 0 },
    { id: 9965, product_id: 'object-15',  url: '/products/object-15/1.jpg',  sort_order: 0 },
  ];
  const paintingImages = [
    { id: 9971, product_id: 'painting-1', url: '/products/painting-1/1.jpg', sort_order: 0 },
    { id: 9972, product_id: 'painting-2', url: '/products/painting-2/1.jpg', sort_order: 0 },
    { id: 9973, product_id: 'painting-3', url: '/products/painting-3/1.jpg', sort_order: 0 },
    { id: 9974, product_id: 'painting-4', url: '/products/painting-4/1.jpg', sort_order: 0 },
    { id: 9975, product_id: 'painting-5', url: '/products/painting-5/1.jpg', sort_order: 0 },
    { id: 9976, product_id: 'painting-6', url: '/products/painting-6/1.jpg', sort_order: 0 },
    { id: 9977, product_id: 'painting-7', url: '/products/painting-7/1.jpg', sort_order: 0 },
    { id: 9978, product_id: 'painting-8', url: '/products/painting-8/1.jpg', sort_order: 0 },
  ];
  const redBrownTileTableImages = [
    { id: 9980, product_id: 'red-brown-tile-table', url: '/products/red-brown-tile-table/1.jpg', sort_order: 0 }, // thumbnail
    { id: 9981, product_id: 'red-brown-tile-table', url: '/products/red-brown-tile-table/1.jpg', sort_order: 1 },
    { id: 9982, product_id: 'red-brown-tile-table', url: '/products/red-brown-tile-table/2.jpg', sort_order: 2 },
    { id: 9983, product_id: 'red-brown-tile-table', url: '/products/red-brown-tile-table/3.jpg', sort_order: 3 },
    { id: 9984, product_id: 'red-brown-tile-table', url: '/products/red-brown-tile-table/4.jpg', sort_order: 4 },
    { id: 9985, product_id: 'red-brown-tile-table', url: '/products/red-brown-tile-table/5.jpg', sort_order: 5 },
    { id: 9986, product_id: 'red-brown-tile-table', url: '/products/red-brown-tile-table/6.jpg', sort_order: 6 },
    { id: 9987, product_id: 'red-brown-tile-table', url: '/products/red-brown-tile-table/7.jpg', sort_order: 7 },
    { id: 9988, product_id: 'red-brown-tile-table', url: '/products/red-brown-tile-table/8.jpg', sort_order: 8 },
    { id: 9989, product_id: 'red-brown-tile-table', url: '/products/red-brown-tile-table/9.jpg', sort_order: 9 },
    { id: 9990, product_id: 'red-brown-tile-table', url: '/products/red-brown-tile-table/10.jpg', sort_order: 10 },
    { id: 9991, product_id: 'red-brown-tile-table', url: '/products/red-brown-tile-table/11.jpg', sort_order: 11 },
    { id: 9992, product_id: 'red-brown-tile-table', url: '/products/red-brown-tile-table/12.jpg', sort_order: 12 },
  ];
  const mintBookCabinetImages = [
    { id: 10000, product_id: 'mint-book-cabinet', url: '/products/mint-book-cabinet/1.jpg', sort_order: 0 }, // thumbnail
    { id: 10001, product_id: 'mint-book-cabinet', url: '/products/mint-book-cabinet/1.jpg', sort_order: 1 },
    { id: 10002, product_id: 'mint-book-cabinet', url: '/products/mint-book-cabinet/2.jpg', sort_order: 2 },
    { id: 10003, product_id: 'mint-book-cabinet', url: '/products/mint-book-cabinet/3.jpg', sort_order: 3 },
    { id: 10004, product_id: 'mint-book-cabinet', url: '/products/mint-book-cabinet/4.jpg', sort_order: 4 },
    { id: 10005, product_id: 'mint-book-cabinet', url: '/products/mint-book-cabinet/5.jpg', sort_order: 5 },
    { id: 10006, product_id: 'mint-book-cabinet', url: '/products/mint-book-cabinet/6.jpg', sort_order: 6 },
    { id: 10007, product_id: 'mint-book-cabinet', url: '/products/mint-book-cabinet/7.jpg', sort_order: 7 },
    { id: 10008, product_id: 'mint-book-cabinet', url: '/products/mint-book-cabinet/8.jpg', sort_order: 8 },
    { id: 10009, product_id: 'mint-book-cabinet', url: '/products/mint-book-cabinet/9.jpg', sort_order: 9 },
    { id: 10010, product_id: 'mint-book-cabinet', url: '/products/mint-book-cabinet/10.jpg', sort_order: 10 },
    { id: 10011, product_id: 'mint-book-cabinet', url: '/products/mint-book-cabinet/11.jpg', sort_order: 11 },
  ];
  const patchedImages = [...otherImages, ...tableFirstImages, ...tableSecondImages, ...acrylicImages, ...cabinetBlackImages, ...tileTableImages, ...whiteTableImages, ...deepGreenImages, ...blackTableImages, ...redBrownTileTableImages, ...mintBookCabinetImages, ...objectImages, ...paintingImages];

  // Hardcoded extra products (not in DB)
  const extraProducts = [
    { id: 'tile-table',        index: 5, name: 'Ceramic Tile Table',       subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'white-table',       index: 6, name: 'White Resin Coffee Table', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'deep-green-table',  index: 7, name: 'Deep Green Resin Table',   subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'black-table',       index: 8, name: 'Black Coated Table',       subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'red-brown-tile-table', index: 9, name: 'Red Brown Tile Table', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'mint-book-cabinet', index: 10, name: 'Mint Book Cabinet', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'object-1', index: 1, name: '', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'object-2', index: 2, name: '', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'object-3', index: 3, name: '', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'object-4', index: 4, name: '', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'object-5',  index: 5,  name: '', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'object-6',  index: 6,  name: '', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'object-7',  index: 7,  name: '', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'object-8',  index: 8,  name: '', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'object-9',  index: 9,  name: '', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'object-10', index: 10, name: '', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'object-11', index: 11, name: '', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'object-12', index: 12, name: '', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'object-13', index: 13, name: '', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'object-14', index: 14, name: '', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'object-15',  index: 15, name: '', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'painting-1', index: 1,  name: '', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'painting-2', index: 2,  name: '', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'painting-3', index: 3,  name: '', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'painting-4', index: 4, name: '', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'painting-5', index: 5, name: '', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'painting-6', index: 6, name: '', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'painting-7', index: 7, name: '', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
    { id: 'painting-8', index: 8, name: '', subtitle: '', description: '', glow: '', accent: '', gradient: '' },
  ];

  // Override product data
  const allProducts = [...(products ?? []), ...extraProducts].map((p) => {
    if (p.id === 'table-first') return { ...p, name: 'Turquoise Resin Table' };
    if (p.id === 'table-second') return { ...p, name: 'Leaking Light Cabinet' };
    if (p.id === 'acrylic-blue-leg') return { ...p, name: 'Acrylic Table' };
    if (p.id === 'cabinet-black') return { ...p, name: 'Glacier Blue Resin Table' };
    return p;
  });

  // Newest pieces first: row 1 = Turquoise + Glacier Blue, row 2 = Black Coated + Ceramic Tile
  const newestOrder = ['table-first', 'cabinet-black', 'black-table', 'tile-table'];
  const newestProducts = newestOrder
    .map((id) => allProducts.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const remainingProducts = allProducts.filter((p) => !newestOrder.includes(p.id));
  const patchedProducts = [...newestProducts, ...remainingProducts];
  const otherSpecs = (allSpecs ?? []).filter(
    (s) => s.product_id !== 'table-first' && s.product_id !== 'table-second' && s.product_id !== 'acrylic-blue-leg' && s.product_id !== 'cabinet-black'
  );
  const patchedSpecs = [
    ...otherSpecs,
    { id: 9001, product_id: 'table-first', label: 'Size',   value: 'Ø 74 - 76 cm  /  H 76 cm',  sort_order: 0 },
    { id: 9002, product_id: 'table-first', label: 'Price',  value: '₩ 1,500,000',            sort_order: 1 },
    { id: 9003, product_id: 'table-first', label: 'Status', value: 'SOLD OUT',               sort_order: 2 },
    { id: 9011, product_id: 'table-second', label: 'Size',  value: 'W 76 cm  /  D 42 cm  /  H 46 cm', sort_order: 0 },
    { id: 9012, product_id: 'table-second', label: 'Price', value: '₩ 700,000',              sort_order: 1 },
    { id: 9021, product_id: 'acrylic-blue-leg', label: 'Size',  value: 'W 38 cm  /  D 40 cm  /  H 52 cm', sort_order: 0 },
    { id: 9022, product_id: 'acrylic-blue-leg', label: 'Price', value: '₩ 200,000',                sort_order: 1 },
    { id: 9031, product_id: 'cabinet-black', label: 'Size',  value: 'Ø 73 - 77 cm  /  H 72 cm',      sort_order: 0 },
    { id: 9032, product_id: 'cabinet-black', label: 'Price', value: '₩ 1,800,000',                sort_order: 1 },
    { id: 9041, product_id: 'tile-table',  label: 'Size',  value: 'W 92.5 cm  /  D 64.5 cm  /  H 35.3 cm', sort_order: 0 },
    { id: 9042, product_id: 'tile-table',  label: 'Price', value: '₩ 750,000',                              sort_order: 1 },
    { id: 9051, product_id: 'white-table',      label: 'Size',  value: 'Ø 48 - 54 cm  /  H 41.8 cm',  sort_order: 0 },
    { id: 9052, product_id: 'white-table',      label: 'Price', value: '₩ 350,000',                    sort_order: 1 },
    { id: 9061, product_id: 'deep-green-table', label: 'Size',  value: 'Ø 38 - 48 cm  /  H 54.5 cm',  sort_order: 0 },
    { id: 9062, product_id: 'deep-green-table', label: 'Price', value: '₩ 410,000',                    sort_order: 1 },
    { id: 9071, product_id: 'black-table',      label: 'Size',   value: 'W 80 cm  /  D 80 cm  /  H 44 cm', sort_order: 0 },
    { id: 9072, product_id: 'black-table',      label: 'Price',  value: '₩ 1,220,000',                     sort_order: 1 },
    { id: 9073, product_id: 'black-table',      label: 'Status', value: 'SOLD OUT',                        sort_order: 2 },
    { id: 9081, product_id: 'red-brown-tile-table', label: 'Size',   value: 'W 98.3 cm  /  D 68.3 cm  /  H 40.5 cm', sort_order: 0 },
    { id: 9082, product_id: 'red-brown-tile-table', label: 'Price',  value: '₩ 2,100,000',                          sort_order: 1 },
    { id: 9083, product_id: 'red-brown-tile-table', label: 'Status', value: 'Available',                            sort_order: 2 },
    { id: 9091, product_id: 'mint-book-cabinet', label: 'Size',   value: 'W 27 cm  /  D 22.5 cm  /  H 133 cm (Legs 40 cm)', sort_order: 0 },
    { id: 9092, product_id: 'mint-book-cabinet', label: 'Price',  value: '₩ 770,000', sort_order: 1 },
    { id: 9093, product_id: 'mint-book-cabinet', label: 'Status', value: 'Available', sort_order: 2 },
  ];

  return (
    <WorksPageClient
      category={cat}
      products={patchedProducts}
      images={patchedImages}
      specs={patchedSpecs}
    />
  );
}
