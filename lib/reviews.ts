import { studios } from "./brand";

export const listings = [
  {
    studio: studios[0], rating: "4.6", total: 27,
    reviews: [
      { name: "Praveen Kumar M", avatar: "praveen", stars: 5, summary: "Praised the team’s courtesy and care while working on his vehicle." },
      { name: "Aryan Tibrewal", avatar: "aryan", stars: 5, summary: "Liked the pricing and how much fresher the team made an older car look." },
    ],
  },
  {
    studio: studios[1], rating: "3.4", total: 9,
    reviews: [
      { name: "Suresh Dhakal", avatar: "suresh", stars: 4, service: "Coating", summary: "Mentioned the coating service, friendly owners, and a pleasant workshop atmosphere." },
    ],
  },
];

