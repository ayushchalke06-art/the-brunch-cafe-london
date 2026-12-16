export type MenuItem = {
  name: string;
  description: string;
  price: number;
  image: string;
  tag?: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  items: MenuItem[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: 'boxes',
    label: 'Signature Brunch Boxes',
    items: [
      {
        name: 'Classic English Brunch Box',
        description:
          'Free-range eggs, Cumberland sausage, smoked back bacon, slow-roast tomatoes, sautéed mushrooms, hash brown and buttered bloomer toast, packed to go.',
        price: 12.5,
        image:
          'https://images.pexels.com/photos/8480750/pexels-photo-8480750.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        tag: 'Most loved',
      },
      {
        name: 'American Pancake & Bacon Box',
        description:
          'Fluffy buttermilk pancakes, crispy streaky bacon, maple syrup and whipped butter — sweet, salty and stacked.',
        price: 11.95,
        image:
          'https://images.pexels.com/photos/22873812/pexels-photo-22873812.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'Garden Veggie & Halloumi Box',
        description:
          'Golden grilled halloumi, smashed avocado, roast vine tomatoes, sautéed greens, hash brown and sourdough toast.',
        price: 11.5,
        image:
          'https://images.pexels.com/photos/17615597/pexels-photo-17615597.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        tag: 'Vegetarian',
      },
      {
        name: 'Caribbean Ackee & Plantain Brunch Box',
        description:
          'Soft ackee with spring onion and thyme, caramelised fried plantain, callaloo, rice & peas and a jerk-spiced tomato relish.',
        price: 13.95,
        image:
          'https://images.pexels.com/photos/27556971/pexels-photo-27556971.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
        tag: 'Brixton favourite',
      },
    ],
  },
  {
    id: 'plates',
    label: 'All-Day Plates',
    items: [
      {
        name: 'Eggs Benedict',
        description:
          'Poached free-range eggs on toasted muffins, honey-cured ham and a silky hollandaise, finished with chives.',
        price: 10.5,
        image:
          'https://images.pexels.com/photos/21771306/pexels-photo-21771306.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'Smashed Avo & Poached Eggs on Sourdough',
        description:
          'Stone-baked sourdough piled with lemony smashed avocado, two poached eggs, chilli flakes and toasted seeds.',
        price: 9.95,
        image:
          'https://images.pexels.com/photos/15366691/pexels-photo-15366691.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'Brioche French Toast',
        description:
          'Thick-cut brioche soaked in vanilla custard, griddled golden and topped with macerated berries and maple butter.',
        price: 9.5,
        image:
          'https://images.pexels.com/photos/9597589/pexels-photo-9597589.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
    ],
  },
  {
    id: 'drinks',
    label: 'Coffee & Fresh Juices',
    items: [
      {
        name: 'Flat White',
        description:
          'Double shot of our Brixton-roasted espresso with velvety steamed milk. Served hot or iced.',
        price: 3.3,
        image:
          'https://images.pexels.com/photos/9949102/pexels-photo-9949102.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'Freshly Squeezed Orange Juice',
        description:
          'Squeezed to order every morning — bright, pulpy and ice cold.',
        price: 3.6,
        image:
          'https://images.pexels.com/photos/158053/fresh-orange-juice-squeezed-refreshing-citrus-158053.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
      {
        name: 'Tropical Mango & Passionfruit Smoothie',
        description:
          'Ripe mango, passionfruit, banana and coconut yoghurt blended thick and sunny.',
        price: 4.5,
        image:
          'https://images.pexels.com/photos/17612822/pexels-photo-17612822.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      },
    ],
  },
];

export type Review = {
  name: string;
  area: string;
  stars: number;
  text: string;
};

export const reviews: Review[] = [
  {
    name: 'Amara O.',
    area: 'Brixton, SW9',
    stars: 5,
    text: 'Ordered brunch boxes for six friends before a Brixton market wander — everything arrived hot, beautifully packed and the Caribbean ackee box is unreal. Easily the best brunch delivery in South London.',
  },
  {
    name: 'James T.',
    area: 'Clapham, SW4',
    stars: 5,
    text: 'The pancake and bacon box has become our Sunday ritual. Delivery was quick, the portions are generous, and the flat white travels better than any coffee I have had delivered.',
  },
  {
    name: 'Priya S.',
    area: 'Stockwell, SW2',
    stars: 5,
    text: 'We used the group order form for a team brunch of fourteen and the whole thing was seamless. The veggie halloumi boxes were gone in minutes — fresh, generous and full of flavour.',
  },
  {
    name: 'Daniel R.',
    area: 'Camberwell, SE5',
    stars: 4,
    text: 'Collection from the cafe in Brixton was easy and friendly, and the eggs benedict was spot on. Will be ordering the family box again for the weekend.',
  },
];
