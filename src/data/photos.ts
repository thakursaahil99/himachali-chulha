/**
 * Photo registry. Static imports give next/image real width/height + a blur
 * placeholder for free.
 *
 * TO REPLACE A PHOTO: drop your own picture into src/assets/photos with the
 * same file name (e.g. siddu.webp) and delete its entry from `photoCredits`
 * (and from `placeholderPhotos` if it is listed there).
 */
import type { StaticImageData } from "next/image";

import aktori from "@/assets/photos/aktori.webp";
import alooPalda from "@/assets/photos/aloo-palda.webp";
import babru from "@/assets/photos/babru.webp";
import brassCookware from "@/assets/photos/brass-cookware.webp";
import buransh from "@/assets/photos/buransh.webp";
import chanaMadra from "@/assets/photos/chana-madra.webp";
import chulha from "@/assets/photos/chulha.webp";
import dham from "@/assets/photos/dham.webp";
import dhamPattal from "@/assets/photos/dham-pattal.webp";
import dhamThali from "@/assets/photos/dham-thali.webp";
import gulgule from "@/assets/photos/gulgule.webp";
import kadduKhatta from "@/assets/photos/kaddu-khatta.webp";
import kahwa from "@/assets/photos/kahwa.webp";
import kaleChaneKhatta from "@/assets/photos/kale-chane-khatta.webp";
import kangraChai from "@/assets/photos/kangra-chai.webp";
import kangriDham from "@/assets/photos/kangri-dham.webp";
import lingdi from "@/assets/photos/lingdi.webp";
import margherita from "@/assets/photos/margherita.webp";
import mittha from "@/assets/photos/mittha.webp";
import mountains from "@/assets/photos/mountains.webp";
import pahadiMaggi from "@/assets/photos/pahadi-maggi.webp";
import paneerPizza from "@/assets/photos/paneer-pizza.webp";
import patrode from "@/assets/photos/patrode.webp";
import pestoPasta from "@/assets/photos/pesto-pasta.webp";
import rajmaMadra from "@/assets/photos/rajma-madra.webp";
import redSaucePasta from "@/assets/photos/red-sauce-pasta.webp";
import restaurant from "@/assets/photos/restaurant.webp";
import riceSalLeaf from "@/assets/photos/rice-sal-leaf.webp";
import salLeaves from "@/assets/photos/sal-leaves.webp";
import sepuBadi from "@/assets/photos/sepu-badi.webp";
import siddu from "@/assets/photos/siddu.webp";
import sidduSteamer from "@/assets/photos/siddu-steamer.webp";
import tudkiyaBhath from "@/assets/photos/tudkiya-bhath.webp";

export const photos: Record<string, StaticImageData> = {
  "aktori": aktori,
  "aloo-palda": alooPalda,
  "babru": babru,
  "brass-cookware": brassCookware,
  "buransh": buransh,
  "chana-madra": chanaMadra,
  "chulha": chulha,
  "dham": dham,
  "dham-pattal": dhamPattal,
  "dham-thali": dhamThali,
  "gulgule": gulgule,
  "kaddu-khatta": kadduKhatta,
  "kahwa": kahwa,
  "kale-chane-khatta": kaleChaneKhatta,
  "kangra-chai": kangraChai,
  "kangri-dham": kangriDham,
  "lingdi": lingdi,
  "margherita": margherita,
  "mittha": mittha,
  "mountains": mountains,
  "pahadi-maggi": pahadiMaggi,
  "paneer-pizza": paneerPizza,
  "patrode": patrode,
  "pesto-pasta": pestoPasta,
  "rajma-madra": rajmaMadra,
  "red-sauce-pasta": redSaucePasta,
  "restaurant": restaurant,
  "rice-sal-leaf": riceSalLeaf,
  "sal-leaves": salLeaves,
  "sepu-badi": sepuBadi,
  "siddu": siddu,
  "siddu-steamer": sidduSteamer,
  "tudkiya-bhath": tudkiyaBhath,
};

/**
 * Dishes with no real photo yet. These show a designed brand card with the
 * dish name (never a photo of a different dish). They are left out of the
 * gallery. TODO: photograph these dishes and remove them from this list.
 */
export const placeholderPhotos = new Set<string>(["rajma-madra","tudkiya-bhath","aktori","buransh"]);

export type Credit = { title: string; author: string; license: string; source: string };

/**
 * Stock photos are from Wikimedia Commons under the licenses below and are
 * credited on /credits (required by CC BY / CC BY-SA).
 * TODO: replace them with photos of YOUR food and remove each entry here.
 * dham, restaurant and mountains are your own photos.
 */
export const photoCredits: Record<string, Credit> = {
  "aloo-palda": {
    "title": "Dahi Aloo – Traditional Indian Potato Curry in Spiced Curd Gravy.jpg",
    "author": "AnsLibFan",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Dahi_Aloo_%E2%80%93_Traditional_Indian_Potato_Curry_in_Spiced_Curd_Gravy.jpg"
  },
  "babru": {
    "title": "Mahashivratri Food 05.jpg",
    "author": "Himalayan Bits",
    "license": "CC BY 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Mahashivratri_Food_05.jpg"
  },
  "brass-cookware": {
    "title": "Himachali cookware-The Brass Heritage.jpg",
    "author": "Rajani Gairshail",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Himachali_cookware-The_Brass_Heritage.jpg"
  },
  "chana-madra": {
    "title": "White Chana Madra.jpg",
    "author": "Niyati Sharma 1505",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:White_Chana_Madra.jpg"
  },
  "chulha": {
    "title": "A cooking pot placed on a earthen stove called Chulha, North India.jpg",
    "author": "Hk31122002",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:A_cooking_pot_placed_on_a_earthen_stove_called_Chulha,_North_India.jpg"
  },
  "dham-pattal": {
    "title": "Mandeali Dham served on Leaf Plate (Pattal).jpg",
    "author": "Paharimanu",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Mandeali_Dham_served_on_Leaf_Plate_(Pattal).jpg"
  },
  "dham-thali": {
    "title": "Dham 2.jpg",
    "author": "Gannu03",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Dham_2.jpg"
  },
  "gulgule": {
    "title": "Gulgule.JPG",
    "author": "Miansari66",
    "license": "CC0",
    "source": "https://commons.wikimedia.org/wiki/File:Gulgule.JPG"
  },
  "kaddu-khatta": {
    "title": "Pumpkin Curry (Kaddu Ki Sabzi).JPG",
    "author": "Mdsmds0",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Pumpkin_Curry_(Kaddu_Ki_Sabzi).JPG"
  },
  "kahwa": {
    "title": "Kashmiri Kahwa 2.jpg",
    "author": "Sayantan Sarkar",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Kashmiri_Kahwa_2.jpg"
  },
  "kale-chane-khatta": {
    "title": "Chana masala gravy.JPG",
    "author": "Seena.ge",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Chana_masala_gravy.JPG"
  },
  "kangra-chai": {
    "title": "Masala Chai.JPG",
    "author": "Miansari66",
    "license": "Public domain",
    "source": "https://commons.wikimedia.org/wiki/File:Masala_Chai.JPG"
  },
  "kangri-dham": {
    "title": "Kangri Dham with chana dal , maani and white rice.jpg",
    "author": "Niyati Sharma 1505",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Kangri_Dham_with_chana_dal_,_maani_and_white_rice.jpg"
  },
  "lingdi": {
    "title": "Vegetable fern.jpg",
    "author": "Mk2010",
    "license": "CC BY-SA 3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Vegetable_fern.jpg"
  },
  "margherita": {
    "title": "Pizza-napoletana.jpg",
    "author": "Fabryx98",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Pizza-napoletana.jpg"
  },
  "mittha": {
    "title": "Lucknowi Zarda.jpg",
    "author": "Bawarchi Khana",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Lucknowi_Zarda.jpg"
  },
  "pahadi-maggi": {
    "title": "Maggi noodles.jpg",
    "author": "Soorajsharma26",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Maggi_noodles.jpg"
  },
  "paneer-pizza": {
    "title": "Tandoori Paneer Pizza from India.jpg",
    "author": "Barthateslisa",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Tandoori_Paneer_Pizza_from_India.jpg"
  },
  "patrode": {
    "title": "Pathrode a dish from India.jpg",
    "author": "Divya Kudua",
    "license": "CC BY 2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Pathrode_a_dish_from_India.jpg"
  },
  "pesto-pasta": {
    "title": "Pasta al pesto fatto in casa.jpg",
    "author": "Marco Del Torchio 95",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Pasta_al_pesto_fatto_in_casa.jpg"
  },
  "red-sauce-pasta": {
    "title": "Penne Arrabbiata.jpg",
    "author": "Petar Milošević",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Penne_Arrabbiata.jpg"
  },
  "rice-sal-leaf": {
    "title": "Rice served on sal leaf plate during Dham in Mandi district, Himachal Pradesh.jpg",
    "author": "Gannu03",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Rice_served_on_sal_leaf_plate_during_Dham_in_Mandi_district,_Himachal_Pradesh.jpg"
  },
  "sal-leaves": {
    "title": "Stitched sal leaves used as traditional plate for Dham, Mandi district, Himachal Pradesh.jpg",
    "author": "Gannu03",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Stitched_sal_leaves_used_as_traditional_plate_for_Dham,_Mandi_district,_Himachal_Pradesh.jpg"
  },
  "sepu-badi": {
    "title": "Mandi Dham.jpg",
    "author": "Gannu03",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Mandi_Dham.jpg"
  },
  "siddu": {
    "title": "Traditional Kulluvi Siddu.jpg",
    "author": "Rajani Gairshail",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Traditional_Kulluvi_Siddu.jpg"
  },
  "siddu-steamer": {
    "title": "Siddu – Traditional Steamed Bread from Himachal Pradesh.jpg",
    "author": "Rajani Gairshail",
    "license": "CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Siddu_%E2%80%93_Traditional_Steamed_Bread_from_Himachal_Pradesh.jpg"
  }
};
