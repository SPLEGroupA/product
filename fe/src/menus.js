const menus = [];
const addMenu = (menu) => {
  menus.push(menu);
};

const addSubMenu = (label, subMenu, menu = menus) => {
  for (const item of menu) {
    if (item.label === label) {
      item.subMenus.push(subMenu);
      return;
    }
    if (item.subMenus) {
      addSubMenu(label, subMenu, item.subMenus);
    }
  }
};

export const settingsMenu = [
  {
    id: 'pengaturan',
    route: '#',
    label: 'Pengaturan',
    permission: 'administrator',
    subMenus: [
      {
        id: 'pengaturan-tampilan',
        route: '/settings/appearance',
        label: 'Pengaturan Tampilan',
        permission: 'administrator',
      },
      {
        id: 'pengaturan-role',
        route: '/settings/role',
        label: 'Pengaturan Role',
        permission: 'administrator',
      },
      {
        id: 'pengaturan-user',
        route: '/settings/user',
        label: 'Pengaturan User',
        permission: 'administrator',
      },
    ]
  },
]

export default menus;

addMenu({
	id: 'katalog',
	route: '#',
    label: 'Katalog',
    permission: '',
	subMenus: [
      {
        id: '_S1Fn5F0CEfGELYfcAyZ6kQ',
        route: '/katalogproduk',
        label: 'Semua Produk',
        permission: '',
      },
      {
        id: '_S1GPBV0CEfGELYfcAyZ6kQ',
        route: '/katalogprodukeksklusif',
        label: 'Produk Eksklusif',
        permission: '',
      },
      {
        id: '_S1GPCF0CEfGELYfcAyZ6kQ',
        route: '/katalogprodukpreowned',
        label: 'Produk Pre-Owned',
        permission: '',
      },
    ],
})

addMenu({
	id: 'review-rating',
	route: '/reviewandrating',
    label: 'Review',
    permission: '',
	subMenus: [],
})

addMenu({
	id: 'wishlist',
	route: '/wishlist',
    label: 'Wishlist',
    permission: '',
	subMenus: [],
})
