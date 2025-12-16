import { type JoyAlbum } from './types';
import pic1 from "./assets/1.jpg";
import pic2 from "./assets/2.jpg";
import pic3 from "./assets/3.jpg";
import pic4 from "./assets/4.jpg";
import pic5 from "./assets/5.jpg";
import pic6 from "./assets/6.jpg";
import pic7 from "./assets/7.jpg";
import pic8 from "./assets/8.jpg";
import pic9 from "./assets/9.jpg";
import pic10 from "./assets/10.jpg";
import pic11 from "./assets/11.jpg";
import pic12 from "./assets/12.jpg";
import pic13 from "./assets/13.jpg";
import pic14 from "./assets/14.jpg";
import pic15 from "./assets/15.jpg";
import pic16 from "./assets/16.jpg";
import pic17 from "./assets/17.jpg";
import pic18 from "./assets/18.jpg";
import pic19 from "./assets/19.jpg";
import pic20 from "./assets/20.jpg";
import pic21 from "./assets/21.jpg";
import pic22 from "./assets/22.jpg";
import pic23 from "./assets/23.jpg";
import pic24 from "./assets/24.jpg";
import pic25 from "./assets/25.jpg";
import pic26 from "./assets/26.jpg";
import pic27 from "./assets/27.jpg";
import pic28 from "./assets/28.jpg";
import pic29 from "./assets/29.jpg";
import pic30 from "./assets/30.jpg";
import pic31 from "./assets/31.jpg";
import pic32 from "./assets/32.jpg";
import pic33 from "./assets/33.jpg";
import pic34 from "./assets/34.jpg";
import pic35 from "./assets/35.jpg";




// Using consistent seeds for picsum to get reproducible images
export const MOCK_ALBUMS: JoyAlbum[] = [
  // New Album featuring your local image as the cover
  {
    id: "custom-upload",
    author: "Trica Reed",
    avatarUrl: pic1,
    images: [pic1, pic2, pic3, pic4, pic5, pic6],
    message: "SGAs first community task!!",
    timestamp: "Just now",
    category: "event",
  },
  {
    id: '1',
    author: 'Perez',
    avatarUrl: 'Assets/381_pic.jpg',
    message: 'Allison is absolutely my bright spot. These pics are from recess.Every year, we have had a handstand competition. This was the first year I’ve won!',
    images: [ pic7, pic8

    ],
    timestamp: '2 hours ago',
    category: 'event'
  },
  {
    id: '2',
    author: 'Perez',
    avatarUrl: 'Assets/381_pic.jpg',
    message: 'MIC DROP',
    images: [
      pic9, pic10, pic11
    ],
    timestamp: '5 hours ago',
    category: 'shoutout'
  },
  {
    id: '3',
    author: 'Hawkins',
    avatarUrl: 'Assets/381_pic.jpg',




    message: 'Yall showed out! From the 60m to the 800m, our team did not come to play, we came to dominate. We placed 1st, 2nd, or 3rd in every single event, never fourth.The dusters dusted the competition and made it clear who runs the track. Every stride, every relay, every finish line crossed was proof that hard work, heart, and hustle pay off.Proud is an understatement.Excellence Is A Habit!',

    images: [ pic12,pic13, pic14
    ],
    timestamp: '1 day ago',
    category: 'event'
  },


  {
    id: '4',
    author: 'Ms. Gibbons',
    avatarUrl: 'https://picsum.photos/seed/avatar4/100/100',
    message: 'Awesome match, Coach! @Justin McLennan #GoEagles!!!',
    images: [ pic15
    ],
    timestamp: '1 day ago',
    category: 'classroom'
  },
  {
    id: '5',
    author: 'Ms. S',
    avatarUrl: 'https://picsum.photos/seed/avatar5/100/100',
    message: 'A LIL STAFF FUN ADDED SOME SMILES ON SCHOLARS FACES :grin:',
    images: [
      pic16,pic17
    ],
    timestamp: '2 days ago',
    category: 'event'
  },
  {
    id: '6',
    author: 'Rima',
    avatarUrl: 'https://picsum.photos/seed/avatar6/100/100',
    message: 'Feeling proud of her essay, check it out if you can and send the shine ',
    images: [
        pic18
    ],
    timestamp: '2 days ago',
    category: 'classroom'
  },
  {
    id: '7',
    author: 'Ms. S',
    avatarUrl: 'https://picsum.photos/seed/avatar7/100/100',
    message: 'THE MATH GALS HAVING FUN - PREPPING FOR THEOR WALK THROUGH',
    images: [
      pic19, pic20
    ],
    timestamp: '3 days ago',
    category: 'shoutout'
  },
  {
    id: '8',
    author: 'Iguina',
    avatarUrl: 'https://picsum.photos/seed/avatar8/100/100',
    message: 'MIT artists in the zone ',
    images: [
      pic21,pic22
    ],
    timestamp: '3 days ago',
    category: 'shoutout'
  },
  {
    id: '9',
    author: 'Perez',
    avatarUrl: 'I don’t HATE lunch/ recess duty',
    images: [
      pic23,pic24
    ],
    timestamp: '4 days ago',
    category: 'classroom'
  },
  {
    id: '10',
    author: 'Schuyler Freyaldenhoven',
    avatarUrl: 'https://picsum.photos/seed/avatar10/100/100',
    message: 'Jakeline showing sisterhood introducing herself and her friends to our new student Shahd who was standing alone at recess',
    images: [
      pic25
    ],
    timestamp: '4 days ago',
    category: 'funny'
  },
  {
    id: '11',
    author: 'Charles',
    avatarUrl: 'https://picsum.photos/seed/avatar11/100/100',
    message: 'Shout out to Mr.U for supporting Ava during math setss!! We appreciate you',
    images: [
      pic26
    ],
    timestamp: '5 days ago',
    category: 'shoutout'
  },
   {
    id: '12',
    author: 'Ms. Rima',
    avatarUrl: 'https://picsum.photos/seed/avatar12/100/100',
    message: 'Pink on Wednesday on Wednesday',
    images: [
      pic27
    ],
    timestamp: '5 days ago',
    category: 'funny'
  },
  {
    id: '13',
    author: 'Iguina',
    avatarUrl: 'https://picsum.photos/seed/avatar13/100/100',
    message: 'Yay our lab worked!',
    images: [
      pic28, pic29
    ],
    timestamp: '6 days ago',
    category: 'event'
  },
  {
    id: '14',
    author: 'Gomez',
    avatarUrl: 'Assets/381_pic.jpg',
    message: 'FUNNNN',
    images: [
      pic30, pic31, pic32, pic33, pic34
    ],
    timestamp: '1 week ago',
    category: 'classroom'
  },
  {
    id: '15',
    author: 'Thomas',
    avatarUrl: 'https://picsum.photos/seed/avatar15/100/100',
    message: 'Scholars using oreo cookies to show  their understanding of moon phases',
    images: [
      pic35,
    ],
    timestamp: '1 week ago',
    category: 'shoutout'
  }
];