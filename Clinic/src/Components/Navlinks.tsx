import { FaStethoscope, FaUserMd } from "react-icons/fa";
import { MdEmergency, MdLocalHospital } from "react-icons/md";

import doctor1 from "../assets/doctor1.jpg";
import doctor2 from "../assets/doctor2.jpg";
import doctor3 from "../assets/doctor3.jpg";
import { SlBadge, SlCalender, SlPeople } from "react-icons/sl";
import { PiSmiley } from "react-icons/pi";
import { IoThumbsUpSharp } from "react-icons/io5";

export const NavLinks = [
  {
    id: 1,
    name: "FAQ",
    link: "/Appointments",
  },
  {
    id: 2,
    name: "Book Appointment",
    link: "/Appointments",
  },

  {
    id: 3,
    name: "Contact Us",
    link: "/Contact",
  },
  {
    id: 4,
    name: "example@example.com",
    link: "/",
  },
];
export interface NavItem {
  id: number;
  name: string;
  link: string;
  dropdown?: { name: string; link: string }[];
  megaMenu?: {
    heading: string;
    links: { name: string; link: string }[];
  }[];
}

export const MainNavLinks: NavItem[] = [
  {
    id: 1,
    name: "Home",
    link: "/",
  },
  {
    id: 2,
    name: "Departments",
    link: "/department",
    dropdown: [
      { name: "Outpatient Surgery", link: "/Surgery" },
      { name: "Cardiac Clinic", link: "/Cardiaclinic" },
      { name: "Gynaecological Clinic", link: "/Gynaecological" },
      { name: "Outpatient Rehabilitation", link: "/Gynaecological" },
      { name: "Laryngological Clinic", link: "/Gynaecological" },
      { name: "Pediatric Clinic", link: "/Gynaecological" },
      { name: "Laboratory Analysis", link: "/Gynaecological" },
    ],
  },
  {
    id: 3,
    name: "Timetable",
    link: "/Timetable",
  },
  {
    id: 4,
    name: "Features",
    link: "/About",
    dropdown: [
      { name: "About", link: "/About" },
      { name: "Our Doctor", link: "/ourDoctor" },
      { name: "Appointments", link: "/Appointments" },
      { name: "News", link: "/NewsPage" },
      { name: "Shop", link: "/Shop" },
      { name: "Contact", link: "/Contact" },
    ],
  },
  {
    id: 5,
    name: "Shortcodes",
    link: "/Shortcode",
    megaMenu: [
      {
        heading: "1",
        links: [
          { name: "Blog Shortcode", link: "/Shortcode" },
          { name: "Buttons & Icons", link: "/ButtonsIcons" },
          { name: "Clients", link: "/Client" },
          { name: "Progress Bars", link: "/ProgressBar" },
          { name: "Custom HTML, CSS, JS", link: "/Custom" },
          { name: "Dividers", link: "#" },
          { name: "Login", link: "/Login" },
          { name: "Register", link: "/Register" },
        ],
      },
      {
        heading: "2",
        links: [
          { name: "Embedded", link: "/Embedded" },
          { name: "Featured Blocks", link: "/FeaturedBlocks" },
          { name: "Gallery", link: "/Gallery" },
          { name: "Google Maps", link: "/GoogleMap" },
          { name: "Icon Boxes", link: "/IconLists" },
          { name: "Images", link: "/Images" },
        ],
      },
      {
        heading: "3",
        links: [
          { name: "Notice Boxes", link: "/NoticeBox" },
          { name: "Portfolio Shortcode", link: "#" },
          { name: "Posts Slider", link: "/ProjectSlider" },
          { name: "Pricing Tables", link: "/PricingTable" },
          { name: "Profiles", link: "Profiles" },
          { name: "Quotes", link: "/Quotes" },
        ],
      },
      {
        heading: "4",
        links: [
          { name: "Sliders", link: "/Sidebars" },
          { name: "Social Sharing", link: "SocialSharing" },
          { name: "Special Headings", link: "/SpecialHeadings" },
          { name: "Tables", link: "/Table" },
          { name: "Tabs & Tours", link: "#" },
          { name: "Toggles & Accordions", link: "/Accordions" },
        ],
      },
    ],
  },
  {
    id: 6,
    name: "Post Types",
    megaMenu: [
      {
        heading: "Blog",
        links: [
          { name: "Standard Blog", link: "/StandardBlog" },
          { name: "Masonry Blog", link: "MasonryBlog" },
          { name: "Timeline Blog ", link: "/Timeline" },
        ],
      },

      {
        heading: "Projects Grid",
        links: [
          { name: "Large Gap ", link: "largeGap" },
          { name: "No Gap", link: "/NoGap" },
          { name: "1 Pixel Gap", link: "/PixelGap" },
        ],
      },
      {
        heading: "Masonry Puzzle",
        links: [
          { name: "Large Gap ", link: "/Large" },
          { name: "No Gap", link: "/No" },
        ],
      },
      {
        heading: "Profiles",
        links: [
          { name: "Horizontal", link: "/Horizontal" },
          { name: "Vertical", link: "/Vertical" },
        ],
      },
    ],
    link: "/StandardBlog",
  },
];

export const slides = [
  {
    id: 1,
    URL: "https://media.istockphoto.com/id/1418999334/photo/doctor-comforting-disabled-elderly-patient-in-wheelchair-at-hospital.jpg?s=612x612&w=0&k=20&c=ghpCHNBR5EaI9sGpz2lQpFJ6Xy4AhcMYz8BoAq2FzuM=",
  },
  {
    id: 2,
    URL: "https://media.istockphoto.com/id/1449587576/photo/orthopedist-examines-the-knee-of-elderly-patient-to-collect-information-for-physical-therapy.jpg?s=612x612&w=0&k=20&c=4wGspHRSRQbf2hc-uvxIhcd7q0vSQ9Yqms5CuLV2T20=",
  },
  {
    id: 3,
    URL: "https://media.istockphoto.com/id/1460981847/photo/indian-doctor-hold-hand-support-disabled-elder-woman-patient-sit-on-wheelchair-at-home.jpg?s=612x612&w=0&k=20&c=DhT60jNgB6djvTjRdY0DSHFmJtPlphNbjZyUMTUz96M=",
  },
  {
    id: 4,
    URL: "https://media.istockphoto.com/id/1299756115/photo/youre-always-there-when-i-need-you.jpg?s=612x612&w=0&k=20&c=IagLVzPmjtPtdQJ5jJIwAKHqk5yQIc0kRH8gY7ipmnY=",
  },
  {
    id: 5,
    URL: "https://media.istockphoto.com/id/1418999382/photo/nurse-talking-to-disabled-patient-while-doctors-discussing-in-background-at-the-hospital.jpg?s=612x612&w=0&k=20&c=xZxjC3roQbx-E-laEY_FXOiMX85RyddsICa4FFI7VG4=",
  },
];

export const featuress = [
  {
    title: "Medical Treatment",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montesmus. Pro vel nibh et elit mollis commodo et nec augueique",
    icon: <MdLocalHospital className="text-[#4575bd] text-4xl" />,
  },
  {
    title: "Emergency Help",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montesmus. Pro vel nibh et elit mollis commodo et nec augueique",
    icon: <MdEmergency className="text-[#4575bd] text-4xl" />,
  },
  {
    title: "Medical professionals",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montesmus. Pro vel nibh et elit mollis commodo et nec augueique",
    icon: <FaUserMd className="text-[#4575bd] text-4xl" />,
  },
  {
    title: "Qualified Doctors",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montesmus. Pro vel nibh et elit mollis commodo et nec augueique",
    icon: <FaStethoscope className="text-[#4575bd] text-4xl" />,
  },
];
export const departments = [
  "Outpatient Surgery",
  "Cardiac Clinic",
  "Ophthalmology Clinic",
  "Gynaecological Clinic",
  "Outpatient Rehabilitation",
  "Laryngological Clinic",
  "Pediatric Clinic",
];
export const departmentt = [
  "Outpatient Surgery",
  "Cardiac Clinic",
  "Ophthalmology Clinic",
  "Gynaecological Clinic",
  "Outpatient Rehabilitation",
  "Laryngological Clinic",
  "Pediatric Clinic",
];
export const services = [
  {
    title: "Ophthalmology Clinic",
    image:
      "https://media.istockphoto.com/id/1403280253/photo/doctor-examining-sick-woman-patient-at-hospital-using-stethoscope-conept-of-illness-medical.jpg?s=612x612&w=0&k=20&c=AwAwgTPx5xDwYglBJppFJF6NsLp1PHR-8HT66a63uLA=",
    icon: "https://i.ibb.co/XsT52wD/eye-icon.png",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montesmus. Pro vel nibh et elit mollis commodo et nec augueique",
  },
  {
    title: "Cardiac Clinic",
    image:
      "https://media.istockphoto.com/id/1481864368/photo/doctor-examining-senior-man-patient-with-a-stethoscope-in-clinic.jpg?s=612x612&w=0&k=20&c=MUEBH3pqBYn4OIziuBjZUWebBQeYqwWGxh1FGBJ2L_8=",
    icon: "https://i.ibb.co/tPh0rPz/heart-icon.png",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montesmus. Pro vel nibh et elit mollis commodo et nec augueique",
  },
  {
    title: "Outpatient Surgery",
    image:
      "https://media.istockphoto.com/id/1433616079/photo/health-care-and-ageing-concept.jpg?s=612x612&w=0&k=20&c=RiudctopBfobQ6udwA2N1WVwlVIrKYs2I9qPNHaqyCs=",
    icon: "https://i.ibb.co/yX5zJwC/chart-icon.png",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montesmus. Pro vel nibh et elit mollis commodo et nec augueique",
  },
  {
    title: "Ophthalmology Clinic",
    image:
      "https://media.istockphoto.com/id/1297604559/photo/promoting-better-health-and-wellbeing.jpg?s=612x612&w=0&k=20&c=Hfqd8Hy91s9OxxQwY43wNI6ThOeBqDL0AYfINvBNPas=",
    icon: "https://i.ibb.co/XsT52wD/eye-icon.png",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montesmus. Pro vel nibh et elit mollis commodo et nec augueique",
  },
  {
    title: "Cardiac Clinic",
    image:
      "https://media.istockphoto.com/id/1426832319/photo/cancer-patient-see-doctor-in-a-hospital.jpg?s=612x612&w=0&k=20&c=n_qhwuNGM3PzzZlk7aNIzODn433bB0_6tkkc3HFsV3I=",
    icon: "https://i.ibb.co/tPh0rPz/heart-icon.png",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montesmus. Pro vel nibh et elit mollis commodo et nec augueique",
  },
  {
    title: "Outpatient Surgery",
    image:
      "https://media.istockphoto.com/id/1171330401/photo/doctor-and-senior-adult-patient-in-office-clinic.jpg?s=612x612&w=0&k=20&c=ZB7ogl2nmlYKc-6hBwPwsB0fxQW0gVw4pwBe9BZ6K4k=",
    icon: "https://i.ibb.co/yX5zJwC/chart-icon.png",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montesmus. Pro vel nibh et elit mollis commodo et nec augueique",
  },
];
export const Services = [
  {
    title: "Ophthalmology Clinic",
    image:
      "https://media.istockphoto.com/id/1403280253/photo/doctor-examining-sick-woman-patient-at-hospital-using-stethoscope-conept-of-illness-medical.jpg?s=612x612&w=0&k=20&c=AwAwgTPx5xDwYglBJppFJF6NsLp1PHR-8HT66a63uLA=",
    icon: "https://i.ibb.co/XsT52wD/eye-icon.png",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montesmus. Pro vel nibh et elit mollis commodo et nec augueique",
    In: "Childrens Health",
  },
  {
    title: "Cardiac Clinic",
    image:
      "https://media.istockphoto.com/id/1481864368/photo/doctor-examining-senior-man-patient-with-a-stethoscope-in-clinic.jpg?s=612x612&w=0&k=20&c=MUEBH3pqBYn4OIziuBjZUWebBQeYqwWGxh1FGBJ2L_8=",
    icon: "https://i.ibb.co/tPh0rPz/heart-icon.png",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montesmus. Pro vel nibh et elit mollis commodo et nec augueique",
    In: "Advise",
  },
  {
    title: "Outpatient Surgery",
    image:
      "https://media.istockphoto.com/id/1433616079/photo/health-care-and-ageing-concept.jpg?s=612x612&w=0&k=20&c=RiudctopBfobQ6udwA2N1WVwlVIrKYs2I9qPNHaqyCs=",
    icon: "https://i.ibb.co/yX5zJwC/chart-icon.png",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montesmus. Pro vel nibh et elit mollis commodo et nec augueique",
    In: "Childrens Health",
  },
  {
    title: "Ophthalmology Clinic",
    image:
      "https://media.istockphoto.com/id/1297604559/photo/promoting-better-health-and-wellbeing.jpg?s=612x612&w=0&k=20&c=Hfqd8Hy91s9OxxQwY43wNI6ThOeBqDL0AYfINvBNPas=",
    icon: "https://i.ibb.co/XsT52wD/eye-icon.png",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montesmus. Pro vel nibh et elit mollis commodo et nec augueique",
    In: "Advise",
  },
  {
    title: "Cardiac Clinic",
    image:
      "https://media.istockphoto.com/id/1426832319/photo/cancer-patient-see-doctor-in-a-hospital.jpg?s=612x612&w=0&k=20&c=n_qhwuNGM3PzzZlk7aNIzODn433bB0_6tkkc3HFsV3I=",
    icon: "https://i.ibb.co/tPh0rPz/heart-icon.png",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montesmus. Pro vel nibh et elit mollis commodo et nec augueique",
    In: "Childrens Health",
  },
  {
    title: "Outpatient Surgery",
    image:
      "https://media.istockphoto.com/id/1171330401/photo/doctor-and-senior-adult-patient-in-office-clinic.jpg?s=612x612&w=0&k=20&c=ZB7ogl2nmlYKc-6hBwPwsB0fxQW0gVw4pwBe9BZ6K4k=",
    icon: "https://i.ibb.co/yX5zJwC/chart-icon.png",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montesmus. Pro vel nibh et elit mollis commodo et nec augueique",
    In: "Advise",
  },
];

export const testimonials = [
  {
    img: doctor1,
    name: "Vanessa Adams",
    title: "Officer Cleaner",
    bg: "#3EB7D6",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tincidunt porta velit, sed suscipit massa consequat sed. Integer est ante, dictum quis metus non, rhoncus accumsan.",
  },
  {
    img: doctor2,
    name: "Daniel Palmer",
    title: "Businessman",
    bg: "#0593D3",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tincidunt porta velit, sed suscipit massa consequat sed. Integer est ante, dictum quis metus non, rhoncus accumsan.",
  },
  {
    img: doctor3,
    name: "Henri Matisse",
    title: "Painter",
    bg: "#2C56A2",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tincidunt porta velit, sed suscipit massa consequat sed. Integer est ante, dictum quis metus non, rhoncus accumsan.",
  },
];
export const Partner = [
  {
    image: doctor1,
  },
  {
    image: doctor2,
  },
  {
    image: doctor3,
  },
  {
    image: doctor1,
  },
  {
    image: doctor3,
  },
];

export const doctors = [
  {
    name: "Dr. Michael Linden",
    specialty: "Throat Specialist",
    image: doctor1,
    phone: "+1-212-333-7078",
    email: "example@example.com",
  },
  {
    name: "Dr. Max Turner",
    specialty: "Cardiologist",
    image: doctor2,
    phone: "+1-212-533-5454",
    email: "example@example.com",
  },
  {
    name: "Dr. Amy Adams",
    specialty: "Rehabilitation Therapy",
    image: doctor3,
    phone: "+1-212-333-7078",
    email: "example@example.com",
  },
  {
    name: "Dr. Julia Jameson",
    specialty: "Pediatrist",
    image: doctor1,
    phone: "+1-212-555-7575",
    email: "example@example.com",
  },
];

export const doctor = [
  "Dr. Nick Sims",
  "Dr. Michael Linden",
  "Dr. Max Turner",
  "Dr. Amy Adams",
  "Dr. Julia Jameson",
];
export const doctors2 = [
  {
    name: "Dr. Julia Jameson",
    role: "Pediatricist",
    phone: "+1-212-555-7575",
    email: "example@example.com",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGRvY3RvcnN8ZW58MHx8MHx8fDA%3D",
  },
  {
    name: "Dr. Amy Adams",
    role: "Rehabilitation Therapy",
    phone: "+1-212-333-7078",
    email: "example@example.com",
    image:
      "https://images.unsplash.com/photo-1550831107-1553da8c8464?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Dr. Max Turner",
    role: "Cardiologist",
    phone: "+1-212-533-5454",
    email: "example@example.com",
    image:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=400&q=80",
  },
];

export const faqs = [
  {
    question: "What are your regular office hours?",
    answer:
      "Cum sociis natoque penatibus et magnis dis parturient ntesmus. Proin vel nibh et elit mollis commodo et nec augue tristique sed Quisque velit nisi, pretium ut lacinia elementum id enim. Nulla quis lorem ut libero malesuada feugiat.",
  },
  {
    question: "What is your appointment policy?",
    answer: "Appointments must be scheduled in advance. Please call us.",
  },
  {
    question: "What should I do if I’m ill?",
    answer: "Contact us immediately or visit the nearest emergency center.",
  },
  {
    question: "How do I get a refill on my prescription?",
    answer: "You can request a refill through our online portal or by phone.",
  },
];
export const FOQ = [
  {
    question: "What are your regular office hours?",
    answer:
      "Cum sociis natoque penatibus et magnis dis parturient ntesmus. Proin vel nibh et elit mollis commodo et nec augue tristique sed Quisque velit nisi, pretium ut lacinia elementum id enim. Nulla quis lorem ut libero malesuada feugiat.",
  },
  {
    question: "What is your appointment policy?",
    answer: "Appointments must be scheduled in advance. Please call us.",
  },
  {
    question: "What should I do if I’m ill?",
    answer: "Contact us immediately or visit the nearest emergency center.",
  },
  {
    question: "How do I get a refill on my prescription?",
    answer: "You can request a refill through our online portal or by phone.",
  },
];
export const Professionals = [
  {
    questions: "Who are you ?",
    answers:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, veritatis labore distinctio totam earum eligendi nulla provident ullam cumque veniam aspernatur reiciendis. Officia sint fugit, eos corrupti debitis ullam labore.",
  },
  {
    questions: "Our services",
    answers:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, veritatis labore distinctio totam earum eligendi nulla provident ullam cumque veniam aspernatur reiciendis. Officia sint fugit, eos corrupti debitis ullam labore.",
  },
  {
    questions: "Qualified Doctors",
    answers:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint, veritatis labore distinctio totam earum eligendi nulla provident ullam cumque veniam aspernatur reiciendis. Officia sint fugit, eos corrupti debitis ullam labore.",
  },
];

export const question = [
  {
    question:
      "Cum sociis natoque penatibus et magnis dis parturient montesmus. Pro vel nibh et elit mollis commodo et nec augueique",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque fermentum massa vel enim feugiat gravida. Phasellus velit risus, euismod a lacus et, mattis condimentum augue. Vivamus fermentum ex quis imperdiet sodales. Sed aliquam nibh tellus, a rutrum turpis pellentesque ac. Nulla nibh libero, tincidunt cursus gravida ut, sodales ut magna. Sed sodales libero sapien, et rutrum mi placerat eget. Nulla vestibulum lacus vel eros eleifend molestie.Sed rutrum, libero non pretium tristique, arcu mi sollicitudin ex, quis venenatis orci tellus vel dolor. Donec gravida, dolor ut auctor facilisis, enim dolor pellentesque lectus, nec vehicula nibh risus ac leo. Mauris volutpat aliquam tellus nec rhoncus. Aliquam et nibh pulvinar, sodales nibh et, pretium urna. Vivamus quam augue, maximus in consequat imperdiet, iaculis non nibh. Aliquam erat volutpat. Curabitur venenatis massa sed lacus tristique, non auctor nisl sodales. Sed ultricies lacus ut libero faucibus fringilla. Ut nisi tellus, posuere vel mattis nec, convallis a metus. Nullam elementum molestie felis nec lobortis. Cras at justo eu elit semper tempor sed quis orci. In risus magna, malesuada vel elementum ut, finibus et nunc.Cras dapibus ullamcorper dictum. Vivamus nec erplacerat felis scelerisque porttitor in ac turpis. In nec imperdiet turpis. Suspendisse quis orci ut orci pulvinar eleifend. Nulla eu mattis ipsum. Integer eget sagittis nulla. Praesent consectetur lacus et maximus eleifend. Integer non lacus dui. Mauris tortor diam, laoreet quis commodo vitae, sodales vel augue",
  },
];

export const Department = [
  "Laboratory Analysis",
  " Pediatric Clinic",
  " Laryngological Clinic",
  "Outpatient Rehabilitation",
  "Gynaecological Clinic",
  "Cardiac Clinic",
  "Outpatient Surgery",
  "Opening Hours",
];
export const Day = [
  {
    Days: "Monday - Friday:",
    time: "8.00 - 17.00",
  },
  {
    Days: "Saturday:",
    time: "9.30 - 18.30",
  },
  {
    Days: "Sunday:",
    time: "9.30 - 18.30",
  },
];

export const stats = [
  {
    icon: <IoThumbsUpSharp size={40} className="text-blue-500 mb-2" />,
    value: 100,
    label: "Quality",
    duration: 5,
  },
  {
    icon: <SlBadge size={40} className="text-blue-500 mb-2" />,
    value: 1000,
    label: "Health Departments",
    duration: 3,
  },
  {
    icon: <SlPeople size={40} className="text-blue-500 mb-2" />,
    value: 1000,
    label: "People Working",
    duration: 3,
  },
  {
    icon: <SlCalender size={40} className="text-blue-500 mb-2" />,
    value: 1000,
    label: "Years of Experience",
    duration: 3,
  },
  {
    icon: <PiSmiley size={40} className="text-blue-500 mb-2" />,
    value: 1000,
    label: "Happy Smiles",
    duration: 3,
  },
];

export const Product = [
  {
    title: "AS-42",
    image: "https://via.placeholder.com/120x160",
    categories: ["Drugs", "Health", "Pharmacy"],
    price: 12,
    rating: 4,
  },
  {
    title: "FG-21",
    image: "https://via.placeholder.com/120x160",
    categories: ["Drugs"],
    price: 60,
    rating: 5,
  },
  {
    title: "JQ-28",
    image: "https://via.placeholder.com/120x160",
    categories: ["Drugs", "Pharmacy"],
    price: 55,
  },
  {
    title: "LS-8D",
    image: "https://via.placeholder.com/120x160",
    categories: ["Drugs"],
    price: 35,
  },
  {
    title: "PW-15",
    image: "https://via.placeholder.com/120x160",
    categories: ["Drugs"],
    price: 155,
    outOfStock: true,
  },
  {
    title: "SH-01",
    image: "https://via.placeholder.com/120x160",
    categories: ["Health"],
    price: 65,
    rating: 5,
  },
  {
    title: "UA-14",
    image: "https://via.placeholder.com/120x160",
    categories: ["Pharmacy"],
    price: 16,
    oldPrice: 20,
    rating: 4,
    sale: true,
  },
  {
    title: "YR-28",
    image: "https://via.placeholder.com/120x160",
    categories: ["Drugs"],
    price: 25,
    rating: 4,
  },
];

export const clinicOptions = [
  "All Events",
  "Laboratory Analysis",
  "Pediatric Clinic",
  "Laryngological Clinic",
  "Outpatient Rehabilitation",
  "Gynaecological Clinic",
  "Ophthalmology Clinic",
  "Cardiac Clinic",
  "Outpatient Surgery",
];
export const timeSlots = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
];
export const schedule = [
  {
    day: "Monday",
    events: [
      {
        clinic: "Laboratory Analysis",
        type: "Analyzes",
        time: "08.00 - 09.00",
        doctor: "Dr. Amy Adams",
        Time: "08.00 - 09.00",
      },
      {
        clinic: "Outpatient Surgery",
        type: "Consultation",
        time: "09.00 - 11.00",
        doctor: "Dr. Michael Linden",
      },
      {
        clinic: "Laboratory Analysis",
        type: "Analyzes",
        time: "08.00 - 09.00",
        doctor: "Dr. Amy Adams",
      },
      {
        clinic: "Outpatient Surgery",
        type: "Consultation",
        time: "09.00 - 11.00",
        doctor: "Dr. Michael Linden",
      },
      {
        clinic: "Laboratory Analysis",
        type: "Analyzes",
        time: "08.00 - 09.00",
        doctor: "Dr. Amy Adams",
      },
      {
        clinic: "Outpatient Surgery",
        type: "Consultation",
        time: "09.00 - 11.00",
        doctor: "Dr. Michael Linden",
      },
    ],
  },
  {
    day: "Tuesday",
    events: [
      {
        clinic: "Laboratory Analysis",
        type: "Analyzes",
        time: "08.00 - 09.00",
        doctor: "Dr. Amy Adams",
      },
      {
        clinic: "Cardiac Clinic",
        type: "Consultation",
        time: "09.00 - 11.00",
        doctor: "Dr. Max Turner",
      },
      {
        clinic: "Laboratory Analysis",
        type: "Analyzes",
        time: "08.00 - 09.00",
        doctor: "Dr. Amy Adams",
      },
      {
        clinic: "Cardiac Clinic",
        type: "Consultation",
        time: "09.00 - 11.00",
        doctor: "Dr. Max Turner",
      },
      {
        clinic: "Laboratory Analysis",
        type: "Analyzes",
        time: "08.00 - 09.00",
        doctor: "Dr. Amy Adams",
      },
      {
        clinic: "Cardiac Clinic",
        type: "Consultation",
        time: "09.00 - 11.00",
        doctor: "Dr. Max Turner",
      },
    ],
  },
  {
    day: "Wednesday",
    events: [
      {
        clinic: "Laboratory Analysis",
        type: "Analyzes",
        time: "08.00 - 09.00",
        doctor: "Dr. Amy Adams",
      },
      {
        clinic: "Gynaecological Clinic",
        type: "Consultation",
        time: "09.00 - 11.00",
        doctor: "Dr. Nick Sims",
      },
      {
        clinic: "Laboratory Analysis",
        type: "Analyzes",
        time: "08.00 - 09.00",
        doctor: "Dr. Amy Adams",
      },
      {
        clinic: "Gynaecological Clinic",
        type: "Consultation",
        time: "09.00 - 11.00",
        doctor: "Dr. Nick Sims",
      },
      {
        clinic: "Laboratory Analysis",
        type: "Analyzes",
        time: "08.00 - 09.00",
        doctor: "Dr. Amy Adams",
      },
      {
        clinic: "Gynaecological Clinic",
        type: "Consultation",
        time: "09.00 - 11.00",
        doctor: "Dr. Nick Sims",
      },
    ],
  },
  {
    day: "Thursday",
    events: [
      {
        clinic: "Laboratory Analysis",
        type: "Analyzes",
        time: "08.00 - 10.00",
        doctor: "Dr. Amy Adams",
      },
      {
        clinic: "Pediatric Clinic",
        type: "Consultation",
        time: "10.00 - 13.00",
        doctor: "Dr. Julia Jameson",
      },
      {
        clinic: "Laboratory Analysis",
        type: "Analyzes",
        time: "08.00 - 10.00",
        doctor: "Dr. Amy Adams",
      },
      {
        clinic: "Pediatric Clinic",
        type: "Consultation",
        time: "10.00 - 13.00",
        doctor: "Dr. Julia Jameson",
      },
      {
        clinic: "Laboratory Analysis",
        type: "Analyzes",
        time: "08.00 - 10.00",
        doctor: "Dr. Amy Adams",
      },
      {
        clinic: "Pediatric Clinic",
        type: "Consultation",
        time: "10.00 - 13.00",
        doctor: "Dr. Julia Jameson",
      },
    ],
  },
  {
    day: "Friday",
    events: [
      {
        clinic: "Laboratory Analysis",
        type: "Analyzes",
        time: "08.00 - 09.00",
        doctor: "Dr. Amy Adams",
      },
      {
        clinic: "Pediatric Clinic",
        type: "Consultation",
        time: "09.00 - 11.00",
        doctor: "Dr. Julia Jameson",
      },
      {
        clinic: "Laboratory Analysis",
        type: "Analyzes",
        time: "08.00 - 09.00",
        doctor: "Dr. Amy Adams",
      },
      {
        clinic: "Pediatric Clinic",
        type: "Consultation",
        time: "09.00 - 11.00",
        doctor: "Dr. Julia Jameson",
      },
      {
        clinic: "Laboratory Analysis",
        type: "Analyzes",
        time: "08.00 - 09.00",
        doctor: "Dr. Amy Adams",
      },
      {
        clinic: "Pediatric Clinic",
        type: "Consultation",
        time: "09.00 - 11.00",
        doctor: "Dr. Julia Jameson",
      },
    ],
  },

  {
    day: "Sunday",
    events: [
      {
        clinic: "Laboratory Analysis",
        type: "Analyzes",
        time: "08.00 - 09.00",
        doctor: "Dr. Amy Adams",
      },
      {
        clinic: "Outpatient Surgery",
        type: "Consultation",
        time: "09.00 - 11.00",
        doctor: "Dr. Michael Linden",
      },
      {
        clinic: "Laboratory Analysis",
        type: "Analyzes",
        time: "08.00 - 09.00",
        doctor: "Dr. Amy Adams",
      },
      {
        clinic: "Outpatient Surgery",
        type: "Consultation",
        time: "09.00 - 11.00",
        doctor: "Dr. Michael Linden",
      },
      {
        clinic: "Laboratory Analysis",
        type: "Analyzes",
        time: "08.00 - 09.00",
        doctor: "Dr. Amy Adams",
      },
      {
        clinic: "Outpatient Surgery",
        type: "Consultation",
        time: "09.00 - 11.00",
        doctor: "Dr. Michael Linden",
      },
    ],
  },
];

export const images = [
  "https://media.istockphoto.com/id/1301695188/photo/female-doctor-stock-photo.jpg?s=612x612&w=0&k=20&c=Yq18Uzthfyz0F901kVwyLDGUaY2pV71Cj4aAjSJb9ls=",
  "https://media.istockphoto.com/id/1301604878/photo/female-doctor-stock-photo.jpg?s=612x612&w=0&k=20&c=LStqEuQboymtacXrp4hZLGLn7wh5yJlg5aP8Qy8EuQU=",
  "https://media.istockphoto.com/id/1301604826/photo/female-doctor-stock-photo.jpg?s=612x612&w=0&k=20&c=Md74zezblVjMuLUN4iiiaDziMsCH4dh7d-NtxjNi420=",
  "https://media.istockphoto.com/id/1301610832/photo/female-doctor-stock-photo.jpg?s=612x612&w=0&k=20&c=FDlE4IikugEFQqxSXwSNuqSVHrZPOOI94Xz0IaQf_90=",
];

// data.ts
export const timelineItems = [
  {
    date: "10 NOV 2015",
    title: "Kids’ Health Questions",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montesmus. Pro vel nibh et elit mollis commodo.",
    category: "Advice, Pediatrics",
    image: "/images/doc1.jpg",
    link: "#",
  },
  {
    date: "15 NOV 2015",
    title: "Do You Know the ABCs of Health Care?",
    description:
      "Cum sociis natoque penatibus et magnis dis parturient montesmus. Pro vel nibh et elit mollis commodo.",
    category: "Live Well",
    image: "/images/doc2.jpg",
    link: "#",
  },
  // Add more items...
];

export const Clinics = [
  {
    title: "Outpatient Surgery",
    subtitle: "In Surgery",
    image:
      "https://plus.unsplash.com/premium_photo-1725408121017-26acdd51cb4c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGZlbWFsZSUyMGJlYXV0aWZ1bCUyMGRvY3RvcnN8ZW58MHx8MHx8fDA%3D",
    icon: "https://plus.unsplash.com/premium_photo-1725408121017-26acdd51cb4c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGZlbWFsZSUyMGJlYXV0aWZ1bCUyMGRvY3RvcnN8ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Cardiac Clinic",
    subtitle: "In Services, Therapy",
    image:
      "https://images.unsplash.com/photo-1659353888158-271b148d924c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGZlbWFsZSUyMGJlYXV0aWZ1bCUyMGRvY3RvcnN8ZW58MHx8MHx8fDA%3D",
    icon: "https://images.unsplash.com/photo-1659353888158-271b148d924c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGZlbWFsZSUyMGJlYXV0aWZ1bCUyMGRvY3RvcnN8ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Ophthalmology Clinic",
    subtitle: "In Therapy",
    image:
      "https://plus.unsplash.com/premium_photo-1661539001597-d8a1767b16b0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGZlbWFsZSUyMGJlYXV0aWZ1bCUyMGRvY3RvcnN8ZW58MHx8MHx8fDA%3D",
    icon: "https://plus.unsplash.com/premium_photo-1661539001597-d8a1767b16b0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGZlbWFsZSUyMGJlYXV0aWZ1bCUyMGRvY3RvcnN8ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Outpatient Surgery",
    subtitle: "In Surgery",
    image:
      "https://plus.unsplash.com/premium_photo-1725408121017-26acdd51cb4c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGZlbWFsZSUyMGJlYXV0aWZ1bCUyMGRvY3RvcnN8ZW58MHx8MHx8fDA%3D",
    icon: "https://plus.unsplash.com/premium_photo-1725408121017-26acdd51cb4c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGZlbWFsZSUyMGJlYXV0aWZ1bCUyMGRvY3RvcnN8ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Cardiac Clinic",
    subtitle: "In Services, Therapy",
    image:
      "https://images.unsplash.com/photo-1659353888158-271b148d924c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGZlbWFsZSUyMGJlYXV0aWZ1bCUyMGRvY3RvcnN8ZW58MHx8MHx8fDA%3D",
    icon: "https://images.unsplash.com/photo-1659353888158-271b148d924c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGZlbWFsZSUyMGJlYXV0aWZ1bCUyMGRvY3RvcnN8ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Ophthalmology Clinic",
    subtitle: "In Therapy",
    image:
      "https://plus.unsplash.com/premium_photo-1661539001597-d8a1767b16b0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGZlbWFsZSUyMGJlYXV0aWZ1bCUyMGRvY3RvcnN8ZW58MHx8MHx8fDA%3D",
    icon: "https://plus.unsplash.com/premium_photo-1661539001597-d8a1767b16b0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGZlbWFsZSUyMGJlYXV0aWZ1bCUyMGRvY3RvcnN8ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Outpatient Surgery",
    subtitle: "In Surgery",
    image:
      "https://plus.unsplash.com/premium_photo-1725408121017-26acdd51cb4c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGZlbWFsZSUyMGJlYXV0aWZ1bCUyMGRvY3RvcnN8ZW58MHx8MHx8fDA%3D",
    icon: "https://plus.unsplash.com/premium_photo-1725408121017-26acdd51cb4c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGZlbWFsZSUyMGJlYXV0aWZ1bCUyMGRvY3RvcnN8ZW58MHx8MHx8fDA%3D",
  },
  {
    title: "Cardiac Clinic",
    subtitle: "In Services, Therapy",
    image:
      "https://images.unsplash.com/photo-1659353888158-271b148d924c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGZlbWFsZSUyMGJlYXV0aWZ1bCUyMGRvY3RvcnN8ZW58MHx8MHx8fDA%3D",
    icon: "https://images.unsplash.com/photo-1659353888158-271b148d924c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGZlbWFsZSUyMGJlYXV0aWZ1bCUyMGRvY3RvcnN8ZW58MHx8MHx8fDA%3D",
  },
];
