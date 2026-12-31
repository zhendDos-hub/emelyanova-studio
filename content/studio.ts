export const studio = {
  name: "Emelyanova Studio", city: "Курск",
  bookingUrl: "",
  maps: {
    id: "226109229594", latitude: 51.808399, longitude: 36.174025,
    url: "https://yandex.ru/maps/org/emelyanova_studio/226109229594/",
    widget: "https://yandex.ru/maps-reviews-widget/226109229594?comments",
  },
};

const { latitude, longitude, id } = studio.maps;
export const mapWidget = `https://yandex.ru/map-widget/v1/?ll=${longitude}%2C${latitude}&z=17&mode=poi&poi%5Buri%5D=ymapsbm1%3A%2F%2Forg%3Foid%3D${id}`;
export const routeUrl = `https://yandex.ru/maps/?rtext=~${latitude}%2C${longitude}&rtt=auto`;
