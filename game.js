/* Nuvva Nena card deck: 150 Telugu cinema personalities.
 *
 * Row format:
 *   [name, role, movies, debut, born, hits, awards, insta, gross, est]
 *
 *   role    H hero, F heroine, D director, M music director, S side character
 *   movies  Telugu films (acted in, directed or composed for)
 *   debut   year of first Telugu film
 *   born    birth year (Age on the card = current year - born)
 *   hits    hits, super hits and blockbusters (always an estimate)
 *   awards  Nandi + Filmfare South + National awards, whole career
 *   insta   Instagram followers in millions, late-2025 level (always an estimate)
 *   gross   worldwide gross of their highest grossing Telugu film, in Rs crore
 *   est     extra fields we are unsure of: m movies, d debut, a age, w awards, g gross
 *
 * Values come from public reporting and are rounded. Hits and Instagram
 * are always approximate. Anything listed in `est` needs a check before
 * a public release. Edit the rows here; the game reads nothing else.
 */
(function (root) {
  const ROWS = [
    // ---------- Heroes ----------
    ['Chiranjeevi', 'H', 156, 1978, 1955, 60, 13, 4.2, 240, 'w'],
    ['Nagarjuna', 'H', 95, 1986, 1959, 30, 12, 3.0, 130, 'mw'],
    ['Balakrishna', 'H', 110, 1974, 1960, 35, 4, 0, 135, 'mwg'],
    ['Venkatesh', 'H', 76, 1986, 1960, 35, 12, 2.5, 303, ''],
    ['Pawan Kalyan', 'H', 30, 1996, 1971, 10, 1, 2.5, 300, 'wg'],
    ['Mahesh Babu', 'H', 36, 1979, 1975, 14, 13, 14, 260, ''],
    ['Jr NTR', 'H', 30, 1991, 1983, 15, 5, 8, 1300, 'w'],
    ['Prabhas', 'H', 24, 2002, 1979, 9, 2, 13, 1810, 'w'],
    ['Allu Arjun', 'H', 24, 1985, 1982, 13, 10, 28, 1742, 'w'],
    ['Ram Charan', 'H', 16, 2007, 1985, 6, 4, 24, 1300, ''],
    ['Ravi Teja', 'H', 75, 1990, 1968, 22, 3, 3.5, 236, 'mw'],
    ['Nani', 'H', 32, 2008, 1984, 14, 3, 6, 120, 'g'],
    ['Vijay Deverakonda', 'H', 15, 2011, 1989, 4, 2, 21, 1050, 'g'],
    ['Ram Pothineni', 'H', 22, 2006, 1988, 7, 1, 4, 75, ''],
    ['Naga Chaitanya', 'H', 24, 2009, 1986, 7, 2, 5, 100, ''],
    ['Akhil Akkineni', 'H', 6, 1995, 1994, 1, 0, 2, 60, 'g'],
    ['Varun Tej', 'H', 15, 2014, 1990, 4, 1, 3, 127, 'w'],
    ['Sai Durgha Tej', 'H', 18, 2014, 1986, 5, 0, 3, 100, ''],
    ['Sharwanand', 'H', 35, 2004, 1984, 8, 2, 2, 60, 'wg'],
    ['Nithiin', 'H', 32, 2002, 1983, 7, 1, 2.5, 60, 'g'],
    ['Gopichand', 'H', 32, 2001, 1979, 8, 1, 1, 45, 'wg'],
    ['Rana Daggubati', 'H', 25, 2010, 1984, 5, 2, 7, 1810, 'w'],
    ['Siddhu Jonnalagadda', 'H', 14, 2008, 1987, 2, 1, 1.5, 125, ''],
    ['Teja Sajja', 'H', 28, 1998, 1995, 4, 1, 2.5, 300, 'mw'],
    ['Adivi Sesh', 'H', 16, 2002, 1985, 5, 1, 1.5, 650, 'w'],
    ['Vishwak Sen', 'H', 15, 2017, 1995, 4, 0, 1.5, 40, 'g'],
    ['Kiran Abbavaram', 'H', 12, 2019, 1990, 3, 0, 1, 50, ''],
    ['Allari Naresh', 'H', 62, 2002, 1982, 15, 2, 0.8, 175, ''],
    ['Sundeep Kishan', 'H', 30, 2010, 1987, 4, 0, 2, 35, 'g'],
    ['Kalyan Ram', 'H', 22, 1989, 1978, 5, 1, 0.6, 65, 'w'],
    ['Rajasekhar', 'H', 85, 1985, 1962, 20, 4, 0.3, 40, 'mwg'],
    ['Srikanth', 'H', 125, 1991, 1968, 20, 2, 0.5, 186, 'mw'],
    ['Nikhil Siddhartha', 'H', 22, 2007, 1985, 5, 1, 2, 120, 'w'],
    ['Naveen Polishetty', 'H', 4, 2012, 1989, 3, 1, 1.5, 70, ''],
    ['Satyadev', 'H', 30, 2011, 1989, 3, 0, 1, 108, 'm'],
    ['Sudheer Babu', 'H', 20, 2012, 1977, 3, 0, 1, 40, 'ag'],
    ['Vaishnav Tej', 'H', 5, 2004, 1995, 1, 1, 1, 100, 'd'],
    ['Manchu Vishnu', 'H', 25, 1985, 1981, 3, 1, 1, 45, 'g'],

    // ---------- Heroines ----------
    ['Anushka Shetty', 'F', 50, 2005, 1981, 14, 6, 6, 1810, ''],
    ['Samantha', 'F', 35, 2010, 1987, 18, 8, 37, 216, 'w'],
    ['Kajal Aggarwal', 'F', 45, 2007, 1985, 16, 2, 28, 165, 'w'],
    ['Tamannaah', 'F', 45, 2005, 1989, 18, 2, 28, 1810, 'w'],
    ['Rashmika Mandanna', 'F', 14, 2018, 1996, 9, 2, 45, 1742, 'w'],
    ['Pooja Hegde', 'F', 14, 2014, 1990, 6, 1, 28, 262, 'w'],
    ['Sai Pallavi', 'F', 9, 2017, 1992, 8, 6, 7, 100, 'w'],
    ['Keerthy Suresh', 'F', 12, 2016, 1992, 8, 3, 18, 180, 'g'],
    ['Shruti Haasan', 'F', 15, 2011, 1986, 10, 4, 25, 618, 'w'],
    ['Rakul Preet Singh', 'F', 25, 2011, 1990, 9, 1, 24, 100, 'wg'],
    ['Sreeleela', 'F', 12, 2021, 2001, 3, 0, 5, 1742, ''],
    ['Mrunal Thakur', 'F', 4, 2022, 1992, 3, 1, 14, 1050, 'wg'],
    ['Nayanthara', 'F', 18, 2006, 1984, 10, 7, 9, 240, 'mw'],
    ['Trisha', 'F', 20, 2004, 1983, 10, 5, 7, 45, 'mwg'],
    ['Ileana DCruz', 'F', 20, 2006, 1987, 7, 2, 15, 70, 'g'],
    ['Shriya Saran', 'F', 45, 2001, 1982, 14, 1, 5, 1300, 'm'],
    ['Genelia', 'F', 15, 2003, 1987, 8, 2, 8, 40, 'g'],
    ['Raashii Khanna', 'F', 25, 2014, 1990, 6, 0, 11, 130, 'g'],
    ['Krithi Shetty', 'F', 10, 2021, 2003, 3, 1, 4, 100, ''],
    ['Anupama Parameswaran', 'F', 18, 2016, 1996, 6, 0, 16, 125, ''],
    ['Nidhhi Agerwal', 'F', 7, 2018, 1993, 2, 0, 3, 75, ''],
    ['Meenakshi Chaudhary', 'F', 10, 2021, 1997, 3, 0, 2.5, 303, ''],
    ['Samyuktha', 'F', 6, 2022, 1995, 4, 0, 1.5, 160, ''],
    ['Ritu Varma', 'F', 15, 2013, 1990, 4, 1, 2, 40, 'wg'],
    ['Lavanya Tripathi', 'F', 20, 2012, 1990, 4, 0, 2.5, 55, 'g'],
    ['Nivetha Thomas', 'F', 10, 2016, 1995, 4, 1, 2, 130, 'w'],
    ['Faria Abdullah', 'F', 7, 2021, 1998, 1, 0, 1.5, 70, ''],
    ['Vijayashanti', 'F', 130, 1980, 1966, 45, 11, 0.2, 260, 'mw'],
    ['Regina Cassandra', 'F', 20, 2012, 1990, 5, 0, 3.5, 50, 'g'],
    ['Kavya Thapar', 'F', 7, 2018, 1995, 1, 0, 1.5, 30, 'g'],
    ['Priyanka Mohan', 'F', 6, 2019, 1994, 3, 0, 3, 300, 'g'],
    ['Bhagyashri Borse', 'F', 3, 2024, 1999, 0, 0, 2, 80, 'g'],

    // ---------- Directors ----------
    ['S. S. Rajamouli', 'D', 12, 2001, 1973, 12, 12, 1.5, 1810, 'w'],
    ['Sukumar', 'D', 9, 2004, 1970, 6, 6, 1, 1742, 'w'],
    ['Trivikram Srinivas', 'D', 12, 1999, 1971, 8, 8, 0, 262, 'w'],
    ['Koratala Siva', 'D', 6, 2013, 1975, 4, 3, 0.3, 450, 'dwg'],
    ['Boyapati Srinu', 'D', 11, 2005, 1970, 6, 3, 0.1, 150, 'wg'],
    ['Puri Jagannadh', 'D', 35, 2000, 1966, 12, 3, 0.5, 75, 'mw'],
    ['Harish Shankar', 'D', 8, 2006, 1978, 3, 1, 0.3, 115, 'g'],
    ['Anil Ravipudi', 'D', 9, 2015, 1982, 8, 2, 0.3, 303, 'w'],
    ['Sekhar Kammula', 'D', 10, 2000, 1972, 6, 8, 0.1, 130, 'wg'],
    ['Nag Ashwin', 'D', 3, 2015, 1986, 3, 3, 0.3, 1050, ''],
    ['Prashanth Neel', 'D', 1, 2023, 1980, 1, 3, 0.1, 618, 'w'],
    ['Sandeep Reddy Vanga', 'D', 1, 2017, 1983, 1, 2, 0.6, 51, ''],
    ['Vamshi Paidipally', 'D', 5, 2007, 1979, 4, 2, 0.2, 175, ''],
    ['Gopichand Malineni', 'D', 7, 2010, 1980, 4, 0, 0.2, 134, 'a'],
    ['Bobby Kolli', 'D', 6, 2014, 1983, 4, 0, 0.2, 236, 'a'],
    ['Krish Jagarlamudi', 'D', 9, 2008, 1978, 3, 4, 0.2, 80, 'wg'],
    ['Surender Reddy', 'D', 10, 2005, 1971, 4, 1, 0.1, 240, 'a'],
    ['V. V. Vinayak', 'D', 14, 2002, 1974, 8, 1, 0.1, 165, ''],
    ['Srinu Vaitla', 'D', 18, 1999, 1972, 7, 2, 0.1, 100, 'a'],
    ['K. Raghavendra Rao', 'D', 105, 1975, 1942, 50, 8, 0.1, 40, 'mwg'],
    ['Ram Gopal Varma', 'D', 30, 1989, 1962, 10, 8, 0.3, 35, 'mwg'],
    ['Prasanth Varma', 'D', 4, 2018, 1990, 3, 2, 0.4, 300, ''],
    ['Venky Atluri', 'D', 5, 2018, 1985, 3, 1, 0.1, 110, 'aw'],
    ['Buchi Babu Sana', 'D', 2, 2021, 1990, 1, 1, 0.1, 100, 'a'],
    ['Srikanth Odela', 'D', 1, 2023, 1993, 1, 1, 0.1, 118, 'a'],
    ['Tharun Bhascker', 'D', 3, 2016, 1988, 2, 2, 0.3, 30, ''],

    // ---------- Music directors ----------
    ['M. M. Keeravani', 'M', 200, 1990, 1961, 70, 20, 0.3, 1810, 'mw'],
    ['Devi Sri Prasad', 'M', 100, 1999, 1979, 45, 12, 2.5, 1742, 'w'],
    ['S. Thaman', 'M', 110, 2009, 1983, 40, 4, 2.5, 300, 'mw'],
    ['Mani Sharma', 'M', 170, 1998, 1964, 60, 5, 0.1, 75, 'mw'],
    ['Anirudh Ravichander', 'M', 6, 2018, 1990, 4, 6, 6, 450, 'w'],
    ['Mickey J. Meyer', 'M', 30, 2006, 1978, 10, 4, 0.2, 100, 'awg'],
    ['Gopi Sundar', 'M', 25, 2015, 1977, 8, 3, 1, 130, 'mw'],
    ['Anup Rubens', 'M', 60, 2004, 1977, 15, 2, 0.2, 75, 'mawg'],
    ['Koti', 'M', 300, 1983, 1952, 80, 9, 0.05, 30, 'mawg'],
    ['R. P. Patnaik', 'M', 60, 2000, 1972, 20, 3, 0.1, 25, 'mawg'],
    ['Ilaiyaraaja', 'M', 120, 1978, 1943, 45, 12, 1, 85, 'mdwg'],
    ['Harris Jayaraj', 'M', 12, 2003, 1975, 5, 7, 0.5, 100, 'mwg'],
    ['Vishal Chandrashekhar', 'M', 6, 2022, 1983, 2, 1, 0.2, 90, 'mawg'],
    ['Bheems Ceciroleo', 'M', 40, 2014, 1982, 8, 0, 0.2, 303, 'mad'],
    ['Hesham Abdul Wahab', 'M', 5, 2023, 1988, 2, 1, 0.3, 70, 'aw'],
    ['Sricharan Pakala', 'M', 25, 2016, 1988, 6, 0, 0.1, 65, 'ma'],
    ['Ramana Gogula', 'M', 15, 1998, 1966, 6, 1, 0.1, 25, 'mawg'],
    ['Kaala Bhairava', 'M', 15, 2019, 1995, 4, 0, 0.2, 1300, 'ma'],

    // ---------- Side characters ----------
    ['Brahmanandam', 'S', 1000, 1987, 1956, 300, 8, 0.4, 1050, 'mwg'],
    ['Ali', 'S', 1000, 1979, 1968, 200, 3, 0.3, 165, 'mdwg'],
    ['Sunil', 'S', 200, 2000, 1974, 60, 4, 0.5, 1742, 'mw'],
    ['Prakash Raj', 'S', 150, 1996, 1965, 70, 20, 1.5, 260, 'mdw'],
    ['Rao Ramesh', 'S', 120, 2002, 1968, 40, 4, 0.2, 1742, 'mw'],
    ['Posani Krishna Murali', 'S', 150, 1992, 1958, 40, 3, 0.1, 100, 'mdwg'],
    ['Tanikella Bharani', 'S', 750, 1984, 1954, 150, 8, 0.1, 150, 'mwg'],
    ['Jagapathi Babu', 'S', 170, 1989, 1962, 40, 9, 1, 1742, 'mwg'],
    ['Ramya Krishnan', 'S', 120, 1985, 1970, 40, 7, 2, 1810, 'mdw'],
    ['Nassar', 'S', 150, 1990, 1958, 60, 5, 0.1, 1810, 'mdw'],
    ['Sathyaraj', 'S', 30, 2013, 1954, 12, 3, 0.3, 1810, 'mw'],
    ['Murali Sharma', 'S', 70, 2007, 1972, 25, 1, 0.3, 262, 'mw'],
    ['Vennela Kishore', 'S', 220, 2005, 1980, 60, 3, 1, 200, 'mwg'],
    ['Satya', 'S', 80, 2009, 1989, 20, 1, 0.8, 60, 'madwg'],
    ['Priyadarshi', 'S', 60, 2016, 1988, 15, 2, 1.5, 70, 'mw'],
    ['Rahul Ramakrishna', 'S', 50, 2015, 1989, 15, 1, 0.6, 1300, 'maw'],
    ['Saptagiri', 'S', 120, 2009, 1983, 20, 1, 0.3, 60, 'madwg'],
    ['Prudhvi Raj', 'S', 250, 1993, 1962, 50, 1, 0.1, 100, 'madwg'],
    ['Raghu Babu', 'S', 250, 1985, 1965, 60, 2, 0.1, 150, 'madwg'],
    ['Ajay', 'S', 140, 2000, 1976, 40, 1, 0.3, 200, 'mawg'],
    ['Brahmaji', 'S', 300, 1986, 1965, 70, 1, 0.4, 216, 'madwg'],
    ['Subbaraju', 'S', 150, 2003, 1977, 40, 0, 0.2, 1810, 'maw'],
    ['Sampath Raj', 'S', 120, 2008, 1972, 30, 1, 0.2, 85, 'madwg'],
    ['Rohini', 'S', 100, 1980, 1969, 30, 4, 0.1, 1810, 'madw'],
    ['Pragathi', 'S', 170, 2002, 1976, 50, 0, 1.5, 127, 'mdwg'],
    ['Tulasi', 'S', 300, 1976, 1967, 60, 3, 0.1, 100, 'madwg'],
    ['Hyper Aadi', 'S', 40, 2016, 1990, 8, 0, 1, 100, 'mag'],
    ['Getup Srinu', 'S', 50, 2014, 1987, 8, 0, 1, 300, 'madg'],
    ['Srinivas Reddy', 'S', 150, 2002, 1974, 40, 1, 0.2, 200, 'madwg'],
    ['Rajendra Prasad', 'S', 230, 1977, 1956, 60, 7, 0.2, 1050, 'mw'],
    ['Naresh', 'S', 200, 1972, 1960, 50, 4, 0.3, 180, 'mwg'],
    ['Sayaji Shinde', 'S', 70, 2002, 1959, 25, 1, 0.1, 100, 'mdwg'],
    ['Ashish Vidyarthi', 'S', 80, 2001, 1962, 30, 1, 0.4, 75, 'mdwg'],
    ['Mukesh Rishi', 'S', 50, 1997, 1956, 15, 0, 0.1, 60, 'mdwg'],
    ['Sudigali Sudheer', 'S', 20, 2016, 1987, 3, 0, 1, 30, 'madg'],
    ['Thagubothu Ramesh', 'S', 120, 2006, 1980, 25, 0, 0.1, 100, 'madg'],
  ];

  const ROLES = {
    H: { label: 'Hero', color: '#d9480f' },
    F: { label: 'Heroine', color: '#c2255c' },
    D: { label: 'Director', color: '#1971c2' },
    M: { label: 'Music director', color: '#7048e8' },
    S: { label: 'Side character', color: '#2b8a3e' },
  };

  // lower: true means the smaller number wins
  const FIELDS = [
    { key: 'movies', label: 'Movies', icon: '🎬', unit: '' },
    { key: 'debut', label: 'Debut year', icon: '📅', unit: '', lower: true },
    { key: 'age', label: 'Age', icon: '🎂', unit: '' },
    { key: 'hits', label: 'Hits', icon: '🔥', unit: '' },
    { key: 'awards', label: 'Awards', icon: '🏆', unit: '' },
    { key: 'insta', label: 'Instagram', icon: '📸', unit: 'M' },
    { key: 'gross', label: 'Top grosser', icon: '💰', unit: '₹ Cr' },
  ];

  // Familiar industry name shown big on the card, and the full name shown under it.
  // Keyed by the row name above (which also names the photo file). Missing = row name, no full name.
  const NAMES = {
    'Chiranjeevi': ['Chiranjeevi', 'Konidela Siva Sankara Vara Prasad'],
    'Nagarjuna': ['Nagarjuna', 'Akkineni Nagarjuna'],
    'Balakrishna': ['Balakrishna', 'Nandamuri Balakrishna'],
    'Venkatesh': ['Venkatesh', 'Daggubati Venkatesh'],
    'Pawan Kalyan': ['Pawan Kalyan', 'Konidela Kalyan Babu'],
    'Mahesh Babu': ['Mahesh Babu', 'Ghattamaneni Mahesh Babu'],
    'Jr NTR': ['Jr NTR', 'Nandamuri Taraka Rama Rao'],
    'Prabhas': ['Prabhas', 'Uppalapati Venkata Suryanarayana Prabhas Raju'],
    'Ram Charan': ['Ram Charan', 'Konidela Ram Charan Teja'],
    'Ravi Teja': ['Ravi Teja', 'Bhupatiraju Ravi Shankar Raju'],
    'Nani': ['Nani', 'Naveen Babu Ghanta'],
    'Vijay Deverakonda': ['Vijay Deverakonda', 'Deverakonda Vijay Sai'],
    'Naga Chaitanya': ['Naga Chaitanya', 'Akkineni Naga Chaitanya'],
    'Varun Tej': ['Varun Tej', 'Konidela Varun Tej'],
    'Sai Durgha Tej': ['Sai Durgha Tej', 'Formerly Sai Dharam Tej'],
    'Sharwanand': ['Sharwanand', 'Sharwanand Myneni'],
    'Nithiin': ['Nithiin', 'Nithin Kumar Reddy'],
    'Gopichand': ['Gopichand', 'Tottempudi Gopichand'],
    'Allari Naresh': ['Allari Naresh', 'Edara Naresh'],
    'Kalyan Ram': ['Kalyan Ram', 'Nandamuri Kalyan Ram'],
    'Rajasekhar': ['Dr. Rajasekhar', ''],
    'Srikanth': ['Srikanth', 'Meka Srikanth'],
    'Satyadev': ['Satyadev', 'Satyadev Kancharana'],
    'Sudheer Babu': ['Sudheer Babu', 'Posani Sudheer Babu'],
    'Vaishnav Tej': ['Vaishnav Tej', 'Panja Vaishnav Tej'],
    'Anushka Shetty': ['Anushka Shetty', 'Sweety Shetty'],
    'Samantha': ['Samantha', 'Samantha Ruth Prabhu'],
    'Tamannaah': ['Tamannaah', 'Tamannaah Bhatia'],
    'Trisha': ['Trisha', 'Trisha Krishnan'],
    'Nayanthara': ['Nayanthara', 'Diana Mariam Kurian'],
    'Ileana DCruz': ["Ileana D'Cruz", ''],
    'Genelia': ['Genelia', "Genelia D'Souza"],
    'Samyuktha': ['Samyuktha', 'Samyuktha Menon'],
    'Sukumar': ['Sukumar', 'Bandreddi Sukumar'],
    'S. S. Rajamouli': ['S. S. Rajamouli', 'Koduri Srisaila Sri Rajamouli'],
    'Trivikram Srinivas': ['Trivikram Srinivas', 'Akella Naga Srinivas Sarma'],
    'Bobby Kolli': ['Bobby Kolli', 'K. S. Ravindra'],
    'Krish Jagarlamudi': ['Krish Jagarlamudi', 'Radha Krishna Jagarlamudi'],
    'K. Raghavendra Rao': ['K. Raghavendra Rao', 'Kovelamudi Raghavendra Rao'],
    'Ram Gopal Varma': ['Ram Gopal Varma', 'RGV · Penmetsa Ram Gopal Varma'],
    'Prashanth Neel': ['Prashanth Neel', 'Prashanth Neelakantapuram'],
    'M. M. Keeravani': ['M. M. Keeravani', 'Koduri Marakathamani Keeravani'],
    'Devi Sri Prasad': ['Devi Sri Prasad', 'DSP'],
    'S. Thaman': ['Thaman S', 'Ghantasala Sai Srinivas Thaman'],
    'Koti': ['Koti', 'Saluri Koteswara Rao'],
    'R. P. Patnaik': ['R. P. Patnaik', 'Ravindra Prasad Patnaik'],
    'Kaala Bhairava': ['Kaala Bhairava', 'Koduri Kaala Bhairava'],
    'Brahmanandam': ['Brahmanandam', 'Kanneganti Brahmanandam'],
    'Sunil': ['Sunil', 'Indukuri Sunil Varma'],
    'Prakash Raj': ['Prakash Raj', 'Prakash Rai'],
    'Jagapathi Babu': ['Jagapathi Babu', 'Veeramachaneni Jagapathi Babu'],
    'Rajendra Prasad': ['Rajendra Prasad', 'Gadde Rajendra Prasad'],
    'Prudhvi Raj': ['30 Years Prudhvi', 'Balireddy Prudhvi Raj'],
    'Naresh': ['VK Naresh', 'Vijaya Krishna Naresh'],
    'Rohini': ['Rohini', 'Rohini Molleti'],
    'Pragathi': ['Pragathi', 'Pragathi Mahavadi'],
  };

  const EST_KEYS = { m: 'movies', d: 'debut', a: 'age', w: 'awards', g: 'gross' };

  const CARDS = ROWS.map((r, i) => ({
    id: i,
    slug: r[0].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    name: (NAMES[r[0]] || [r[0]])[0],
    full: (NAMES[r[0]] || [r[0], ''])[1],
    role: r[1],
    movies: r[2],
    debut: r[3],
    born: r[4],
    hits: r[5],
    awards: r[6],
    insta: r[7],
    gross: r[8],
    est: ['hits', 'insta'].concat([...(r[9] || '')].map((c) => EST_KEYS[c])),
  }));

  const api = { CARDS, FIELDS, ROLES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.NN_CARDS = api;
})(typeof window !== 'undefined' ? window : globalThis);

;
/* Photos by card slug. Empty string: photo supplied by you. Otherwise a credit line. */
window.NN_PHOTOS = {
 "adivi-sesh": "",
 "ajay": "",
 "akhil-akkineni": "",
 "ali": "",
 "allari-naresh": "",
 "allu-arjun": "",
 "anil-ravipudi": "",
 "anirudh-ravichander": "",
 "anup-rubens": "",
 "anupama-parameswaran": "",
 "anushka-shetty": "",
 "ashish-vidyarthi": "",
 "balakrishna": "",
 "bhagyashri-borse": "",
 "bheems-ceciroleo": "",
 "bobby-kolli": "",
 "boyapati-srinu": "",
 "brahmaji": "",
 "brahmanandam": "",
 "buchi-babu-sana": "",
 "chiranjeevi": "",
 "devi-sri-prasad": "",
 "faria-abdullah": "",
 "genelia": "",
 "getup-srinu": "",
 "gopi-sundar": "",
 "gopichand": "",
 "gopichand-malineni": "",
 "harish-shankar": "",
 "harris-jayaraj": "",
 "hesham-abdul-wahab": "",
 "hyper-aadi": "",
 "ilaiyaraaja": "",
 "ileana-dcruz": "",
 "jagapathi-babu": "",
 "jr-ntr": "",
 "k-raghavendra-rao": "",
 "kaala-bhairava": "",
 "kajal-aggarwal": "",
 "kalyan-ram": "",
 "kavya-thapar": "",
 "keerthy-suresh": "",
 "kiran-abbavaram": "",
 "koratala-siva": "",
 "koti": "",
 "krish-jagarlamudi": "",
 "krithi-shetty": "",
 "lavanya-tripathi": "",
 "m-m-keeravani": "",
 "mahesh-babu": "",
 "manchu-vishnu": "",
 "mani-sharma": "",
 "meenakshi-chaudhary": "",
 "mickey-j-meyer": "",
 "mrunal-thakur": "",
 "mukesh-rishi": "",
 "murali-sharma": "",
 "nag-ashwin": "",
 "naga-chaitanya": "",
 "nagarjuna": "",
 "nani": "",
 "naresh": "",
 "nassar": "",
 "naveen-polishetty": "",
 "nayanthara": "",
 "nidhhi-agerwal": "",
 "nikhil-siddhartha": "",
 "nithiin": "",
 "nivetha-thomas": "",
 "pawan-kalyan": "",
 "pooja-hegde": "",
 "posani-krishna-murali": "",
 "prabhas": "",
 "pragathi": "",
 "prakash-raj": "",
 "prasanth-varma": "",
 "prashanth-neel": "",
 "priyadarshi": "",
 "priyanka-mohan": "",
 "prudhvi-raj": "",
 "puri-jagannadh": "",
 "r-p-patnaik": "",
 "raashii-khanna": "",
 "raghu-babu": "",
 "rahul-ramakrishna": "",
 "rajasekhar": "",
 "rajendra-prasad": "",
 "rakul-preet-singh": "",
 "ram-charan": "",
 "ram-gopal-varma": "",
 "ram-pothineni": "",
 "ramana-gogula": "",
 "ramya-krishnan": "",
 "rana-daggubati": "",
 "rao-ramesh": "",
 "rashmika-mandanna": "",
 "ravi-teja": "",
 "regina-cassandra": "",
 "ritu-varma": "",
 "rohini": "",
 "s-s-rajamouli": "",
 "s-thaman": "",
 "sai-durgha-tej": "",
 "sai-pallavi": "",
 "samantha": "",
 "sampath-raj": "",
 "samyuktha": "",
 "sandeep-reddy-vanga": "",
 "saptagiri": "",
 "sathyaraj": "",
 "satya": "",
 "satyadev": "",
 "sayaji-shinde": "",
 "sekhar-kammula": "",
 "sharwanand": "",
 "shriya-saran": "",
 "shruti-haasan": "",
 "siddhu-jonnalagadda": "",
 "sreeleela": "",
 "sricharan-pakala": "",
 "srikanth": "",
 "srikanth-odela": "",
 "srinivas-reddy": "",
 "srinu-vaitla": "",
 "subbaraju": "",
 "sudheer-babu": "",
 "sudigali-sudheer": "",
 "sukumar": "",
 "sundeep-kishan": "",
 "sunil": "",
 "surender-reddy": "",
 "tamannaah": "",
 "tanikella-bharani": "",
 "teja-sajja": "",
 "thagubothu-ramesh": "",
 "tharun-bhascker": "",
 "trisha": "",
 "trivikram-srinivas": "",
 "tulasi": "",
 "v-v-vinayak": "",
 "vaishnav-tej": "",
 "vamshi-paidipally": "",
 "varun-tej": "",
 "venkatesh": "",
 "venky-atluri": "",
 "vennela-kishore": "",
 "vijay-deverakonda": "",
 "vijayashanti": "",
 "vishal-chandrashekhar": "",
 "vishwak-sen": ""
};

;
/* Nuvva Nena rules engine. Pure state transitions, run only on the host.
 * Works in the browser (window.NN_ENGINE) and in Node (require).
 */
(function (root) {
  const deck =
    typeof module !== 'undefined' && module.exports ? require('./cards.js') : root.NN_CARDS;
  const { CARDS, FIELDS } = deck;

  const MAX_PLAYERS = 6;
  const MIN_PLAYERS = 2;
  // Cards each player gets by default, by player count
  const AUTO_CARDS = { 2: 20, 3: 15, 4: 12, 5: 10, 6: 8 };

  const DEFAULT_SETTINGS = {
    mode: 'untimed', // 'untimed' | 'timed'
    roundCap: 100, // untimed backstop
    minutes: 10, // timed game length
    cardsPerPlayer: 0, // 0 = auto by player count
    turnSecs: 20, // 0 = no turn timer
    compare: 'all', // 'all' = everyone, 'next' = only the next player
    flop: false, // quick game (optional): the weakest card of each round leaves the game
  };

  const SETTING_CHOICES = {
    mode: ['untimed', 'timed'],
    roundCap: [50, 75, 100, 150],
    minutes: [5, 10, 15, 20, 30],
    cardsPerPlayer: [0, 5, 8, 10, 12, 15, 20, 25],
    turnSecs: [0, 10, 15, 20, 30, 45],
    compare: ['all', 'next'],
    flop: [false, true],
  };

  const REVEAL_MS = 7500;
  const FIELD_KEYS = FIELDS.map((f) => f.key);

  function fieldDef(key) {
    return FIELDS.find((f) => f.key === key);
  }

  function value(cardId, field, year) {
    const c = CARDS[cardId];
    return field === 'age' ? year - c.born : c[field];
  }

  // true if a beats b on this field
  function beats(a, b, field) {
    return fieldDef(field).lower ? a < b : a > b;
  }

  function shuffle(arr, rng) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function cardsFor(settings, n) {
    return settings.cardsPerPlayer || AUTO_CARDS[n] || 8;
  }

  function sanitizeSettings(s) {
    const out = { ...DEFAULT_SETTINGS };
    for (const k of Object.keys(SETTING_CHOICES)) {
      if (s && SETTING_CHOICES[k].includes(s[k])) out[k] = s[k];
    }
    return out;
  }

  function canStart(players, settings) {
    const n = players.length;
    if (n < MIN_PLAYERS) return 'At least 2 players are needed.';
    if (n > MAX_PLAYERS) return 'At most 6 players can play.';
    if (n * cardsFor(settings, n) > CARDS.length)
      return `Not enough cards: ${n} players × ${cardsFor(settings, n)} cards is more than ${CARDS.length}.`;
    return null;
  }

  /* players: [{id, name}] in lobby order. Returns a new game state. */
  function newGame(players, settings, rng, now, year) {
    settings = sanitizeSettings(settings);
    const err = canStart(players, settings);
    if (err) throw new Error(err);
    const seats = shuffle(players, rng);
    const per = cardsFor(settings, seats.length);
    const dealt = shuffle(
      CARDS.map((c) => c.id),
      rng
    ).slice(0, per * seats.length);
    const ps = seats.map((p, i) => ({
      id: p.id,
      name: p.name,
      pile: dealt.slice(i * per, (i + 1) * per),
      out: false,
      outRound: 0,
    }));
    const s = {
      phase: 'choose',
      settings,
      year,
      players: ps,
      turn: 0,
      round: 1,
      pot: [],
      flopped: [],
      cur: null,
      last: null,
      startedAt: now,
      endsAt: settings.mode === 'timed' ? now + settings.minutes * 60000 : 0,
      deadline: settings.turnSecs ? now + settings.turnSecs * 1000 : 0,
      revealUntil: 0,
      result: null,
    };
    return s;
  }

  function alive(s) {
    return s.players.filter((p) => !p.out);
  }

  function nextAliveIndex(s, from) {
    const n = s.players.length;
    for (let k = 1; k <= n; k++) {
      const i = (from + k) % n;
      if (!s.players[i].out) return i;
    }
    return from;
  }

  function idx(s, pid) {
    return s.players.findIndex((p) => p.id === pid);
  }

  /* A player picks a stat: either the active player at the start of a round,
   * or the tie-break picker after a tie. Plays one step of the round. */
  function chooseField(s, pid, field, rng, now) {
    if (!FIELD_KEYS.includes(field)) return s;
    if (s.phase === 'choose') {
      if (s.players[s.turn].id !== pid) return s;
      s = JSON.parse(JSON.stringify(s));
      const chooser = s.turn;
      let contestants;
      if (s.settings.compare === 'next') contestants = [chooser, nextAliveIndex(s, chooser)];
      else contestants = s.players.map((p, i) => i).filter((i) => !s.players[i].out);
      s.cur = {
        chooser,
        field,
        steps: [],
        pool: s.pot.slice(),
        potIn: s.pot.length,
        inPlay: contestants.filter((i) => s.players[i].pile.length > 0),
        picker: chooser,
      };
      s.pot = [];
    } else if (s.phase === 'tiebreak') {
      if (s.players[s.cur.picker].id !== pid) return s;
      s = JSON.parse(JSON.stringify(s));
    } else {
      return s;
    }
    return playStep(s, field, rng, now);
  }

  function playStep(s, field, rng, now) {
    const cur = s.cur;
    const step = cur.inPlay.map((i) => {
      const card = s.players[i].pile.shift();
      cur.pool.push(card);
      return { i, pid: s.players[i].id, card, value: value(card, field, s.year) };
    });
    let best = step[0].value;
    for (const x of step) if (beats(x.value, best, field)) best = x.value;
    const top = step.filter((x) => x.value === best);
    cur.steps.push({
      field,
      picker: s.players[cur.picker].id,
      auto: !!cur.auto,
      plays: step.map(({ pid, card, value }) => ({ pid, card, value })),
      best,
      tied: top.length > 1 ? top.map((x) => x.pid) : [],
    });
    cur.auto = false;
    if (top.length === 1) return settle(s, top[0].i, rng, now);
    // Tie: the tied players with cards left play again on a stat picked by one of them
    cur.inPlay = top.map((x) => x.i).filter((i) => s.players[i].pile.length > 0);
    if (cur.inPlay.length === 0) return settle(s, -1, rng, now);
    if (cur.inPlay.length === 1) {
      cur.steps.push({ plays: [], best: null, tied: [], walkover: s.players[cur.inPlay[0]].id });
      return settle(s, cur.inPlay[0], rng, now);
    }
    // The round's chooser picks if they are still in the tie, else the next tied player clockwise
    const n = s.players.length;
    let picker = cur.inPlay[0];
    for (let k = 0; k < n; k++) {
      const i = (cur.chooser + k) % n;
      if (cur.inPlay.includes(i)) {
        picker = i;
        break;
      }
    }
    cur.picker = picker;
    // The tied players' next cards are compared straight away on the same stat
    return playStep(s, field, rng, now);
  }

  function settle(s, winner, rng, now) {
    const cur = s.cur;
    const pool = cur.pool;
    // Quick game: the weakest card of the deciding step leaves the game
    let flop = null;
    const decider = cur.steps.filter((st) => st.plays.length > 1).pop();
    if (s.settings.flop && winner >= 0 && decider) {
      let worst = decider.plays[0].value;
      for (const x of decider.plays) if (beats(worst, x.value, decider.field)) worst = x.value;
      const low = decider.plays.filter((x) => x.value === worst);
      const pick = low[Math.floor(rng() * low.length)];
      flop = { pid: pick.pid, card: pick.card, field: decider.field };
      pool.splice(pool.indexOf(pick.card), 1);
      s.flopped.push(pick.card);
    }

    let taken = 0;
    if (winner >= 0) {
      taken = pool.length;
      s.players[winner].pile.push(...shuffle(pool, rng));
    } else {
      // Nobody left to break the tie: the cards wait for the next round's winner
      s.pot.push(...pool);
    }

    for (const p of s.players) {
      if (!p.out && p.pile.length === 0) {
        p.out = true;
        p.outRound = s.round;
      }
    }

    s.last = {
      round: s.round,
      chooser: s.players[cur.chooser].id,
      field: cur.field,
      steps: cur.steps,
      winner: winner >= 0 ? s.players[winner].id : null,
      taken,
      flop,
      potIn: cur.potIn,
      potLeft: s.pot.length,
    };
    s.cur = null;
    s.phase = 'reveal';
    s.revealUntil = now + REVEAL_MS;
    s.deadline = 0;
    return s;
  }

  /* Pick a random stat for a player whose timer ran out. */
  function autoChoose(s, rng, now) {
    let pid;
    if (s.phase === 'choose') pid = s.players[s.turn].id;
    else if (s.phase === 'tiebreak') pid = s.players[s.cur.picker].id;
    else return s;
    const field = FIELD_KEYS[Math.floor(rng() * FIELD_KEYS.length)];
    const was = s.phase;
    s = JSON.parse(JSON.stringify(s));
    if (s.cur) s.cur.auto = true;
    const out = chooseField(s, pid, field, rng, now);
    if (was === 'choose') {
      const st = (out.cur ? out.cur.steps : out.last.steps)[0];
      if (st) st.auto = true;
    }
    return out;
  }

  function finish(s, reason) {
    if (s.cur) {
      // A tie-break was cut short: its cards go back to the players who played them
      for (const st of s.cur.steps)
        for (const p of st.plays) {
          const pl = s.players.find((x) => x.id === p.pid);
          if (pl && !pl.left) pl.pile.push(p.card);
        }
      s.cur = null;
    }
    const ranking = s.players
      .map((p) => ({ id: p.id, name: p.name, cards: p.pile.length, outRound: p.outRound }))
      .sort((a, b) => b.cards - a.cards || b.outRound - a.outRound);
    const topCards = ranking[0].cards;
    const winners = ranking.filter((r) => r.cards === topCards).map((r) => r.id);
    s.phase = 'over';
    s.result = { reason, ranking, winners };
    s.deadline = 0;
    s.revealUntil = 0;
    return s;
  }

  /* After the reveal: check for the end, else move the turn clockwise. */
  function nextTurn(s, now) {
    if (s.phase !== 'reveal') return s;
    s = JSON.parse(JSON.stringify(s));
    const left = alive(s);
    if (left.length <= 1) return finish(s, 'last');
    if (s.settings.mode === 'timed' && now >= s.endsAt) return finish(s, 'time');
    if (s.settings.mode === 'untimed' && s.round >= s.settings.roundCap) return finish(s, 'cap');
    s.round += 1;
    s.turn = nextAliveIndex(s, s.turn);
    s.phase = 'choose';
    s.deadline = s.settings.turnSecs ? now + s.settings.turnSecs * 1000 : 0;
    s.revealUntil = 0;
    return s;
  }

  /* Host clock: run timers. Returns the same object if nothing changed. */
  function tick(s, rng, now) {
    if (s.phase === 'choose' || s.phase === 'tiebreak') {
      if (s.phase === 'choose' && s.settings.mode === 'timed' && now >= s.endsAt) {
        return finish(JSON.parse(JSON.stringify(s)), 'time');
      }
      if (s.deadline && now >= s.deadline) return autoChoose(s, rng, now);
    } else if (s.phase === 'reveal' && now >= s.revealUntil) {
      return nextTurn(s, now);
    }
    return s;
  }

  /* A player leaves mid-game: their cards go to the pot, they are out. */
  function removePlayer(s, pid, now, rng) {
    const i = idx(s, pid);
    if (i < 0 || s.players[i].out || s.phase === 'over') return s;
    s = JSON.parse(JSON.stringify(s));
    const p = s.players[i];
    s.pot.push(...p.pile);
    p.pile = [];
    p.out = true;
    p.outRound = s.round;
    p.left = true;
    if (s.phase === 'tiebreak') {
      const cur = s.cur;
      cur.inPlay = cur.inPlay.filter((x) => x !== i);
      if (cur.inPlay.length <= 1) {
        if (cur.inPlay.length === 1) cur.steps.push({ plays: [], best: null, tied: [], walkover: s.players[cur.inPlay[0]].id });
        s = settle(s, cur.inPlay.length ? cur.inPlay[0] : -1, rng || Math.random, now);
      } else if (cur.picker === i) {
        cur.picker = cur.inPlay[0];
        s.deadline = s.settings.turnSecs ? now + s.settings.turnSecs * 1000 : 0;
      }
    }
    if (alive(s).length <= 1) {
      const last = alive(s)[0];
      if (last) last.pile.push(...s.pot);
      s.pot = [];
      return finish(s, 'last');
    }
    if (s.phase === 'choose' && s.turn === i) {
      s.turn = nextAliveIndex(s, i);
      s.deadline = s.settings.turnSecs ? now + s.settings.turnSecs * 1000 : 0;
    }
    return s;
  }

  /* What everyone may see: card counts, no hidden cards. */
  function publicView(s) {
    return {
      phase: s.phase,
      settings: s.settings,
      year: s.year,
      round: s.round,
      turn: s.turn,
      pot: s.pot.length,
      flopped: (s.flopped || []).length,
      endsAt: s.endsAt,
      deadline: s.deadline,
      revealUntil: s.revealUntil,
      last: s.last,
      tb: s.phase === 'tiebreak' && s.cur
        ? { steps: s.cur.steps, picker: s.players[s.cur.picker].id, inPlay: s.cur.inPlay.map((i) => s.players[i].id) }
        : null,
      result: s.result,
      players: s.players.map((p) => ({
        id: p.id,
        name: p.name,
        count: p.pile.length,
        out: p.out,
        left: !!p.left,
      })),
    };
  }

  function topCard(s, pid) {
    const i = idx(s, pid);
    return i < 0 ? null : s.players[i].pile[0] ?? null;
  }

  function estimateMinutes(n, settings) {
    // Rough guide only: about 12 seconds per round including the reveal
    const per = (settings.turnSecs ? Math.min(settings.turnSecs, 10) : 8) + REVEAL_MS / 1000;
    if (settings.mode === 'timed') return settings.minutes;
    const total = cardsFor(settings, n) * n;
    const expectedRounds = settings.flop
      ? Math.min(settings.roundCap, Math.round(total * 0.9))
      : settings.roundCap;
    return Math.max(1, Math.round((expectedRounds * per) / 60));
  }

  const api = {
    MAX_PLAYERS,
    MIN_PLAYERS,
    AUTO_CARDS,
    DEFAULT_SETTINGS,
    SETTING_CHOICES,
    REVEAL_MS,
    FIELD_KEYS,
    value,
    beats,
    shuffle,
    cardsFor,
    sanitizeSettings,
    canStart,
    newGame,
    chooseField,
    autoChoose,
    finish,
    nextTurn,
    tick,
    removePlayer,
    publicView,
    topCard,
    estimateMinutes,
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.NN_ENGINE = api;
})(typeof window !== 'undefined' ? window : globalThis);

;
/* Nuvva Nena networking. No game server: phones talk through free public
 * MQTT brokers over secure websockets (HiveMQ first, EMQX as backup).
 * ?local=1 swaps MQTT for a BroadcastChannel, so several tabs on one
 * computer can play together (handy for testing).
 */
(function (root) {
  const PREFIX = 'nuvvanena/v1/';
  const BROKERS = ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt'];

  function params() {
    return new URLSearchParams(location.search);
  }

  function matches(filter, topic) {
    const f = filter.split('/');
    const t = topic.split('/');
    for (let i = 0; i < f.length; i++) {
      if (f[i] === '#') return true;
      if (f[i] !== '+' && f[i] !== t[i]) return false;
    }
    return f.length === t.length;
  }

  function makeLocal(onStatus) {
    const bc = new BroadcastChannel('nuvvanena');
    const subs = [];
    const retained = new Map();
    const deliver = (topic, payload) => {
      for (const s of subs) if (matches(s.filter, topic)) s.fn(topic, payload);
    };
    bc.onmessage = (e) => {
      const { topic, payload, retain, sync } = e.data;
      if (sync) {
        // Another tab subscribed: replay what we retained
        for (const [t, p] of retained) if (matches(sync, t)) bc.postMessage({ topic: t, payload: p });
        return;
      }
      if (retain) payload == null ? retained.delete(topic) : retained.set(topic, payload);
      if (payload != null) deliver(topic, payload);
    };
    setTimeout(() => onStatus('online'), 0);
    return {
      kind: 'local',
      brokerIndex: 0,
      publish(topic, obj, retain) {
        const payload = obj == null ? null : JSON.stringify(obj);
        if (retain) payload == null ? retained.delete(PREFIX + topic) : retained.set(PREFIX + topic, payload);
        bc.postMessage({ topic: PREFIX + topic, payload, retain: !!retain });
      },
      subscribe(filter, fn) {
        const full = PREFIX + filter;
        subs.push({ filter: full, fn: (t, p) => fn(t.slice(PREFIX.length), JSON.parse(p)) });
        bc.postMessage({ sync: full });
      },
      unsubscribeAll() {
        subs.length = 0;
      },
      end() {
        bc.close();
      },
    };
  }

  function makeMqtt(brokerIndex, onStatus) {
    const override = params().get('broker');
    const url = override || BROKERS[brokerIndex] || BROKERS[0];
    const client = root.mqtt.connect(url, {
      clientId: 'nn_' + Math.random().toString(36).slice(2, 12),
      reconnectPeriod: 2500,
      connectTimeout: 8000,
      clean: true,
      keepalive: 30,
    });
    const subs = [];
    client.on('connect', () => {
      onStatus('online');
      // Re-subscribe after a reconnect
      for (const s of subs) client.subscribe(s.full, { qos: 0 });
    });
    client.on('reconnect', () => onStatus('reconnecting'));
    client.on('offline', () => onStatus('reconnecting'));
    client.on('error', () => onStatus('error'));
    client.on('message', (topic, buf) => {
      if (!buf || !buf.length) return;
      let obj;
      try {
        obj = JSON.parse(buf.toString());
      } catch (e) {
        return;
      }
      for (const s of subs) if (matches(s.full, topic)) s.fn(topic.slice(PREFIX.length), obj);
    });
    return {
      kind: 'mqtt',
      brokerIndex,
      publish(topic, obj, retain) {
        const payload = obj == null ? '' : JSON.stringify(obj);
        client.publish(PREFIX + topic, payload, { qos: 0, retain: !!retain });
      },
      subscribe(filter, fn) {
        const full = PREFIX + filter;
        subs.push({ full, fn });
        if (client.connected) client.subscribe(full, { qos: 0 });
      },
      unsubscribeAll() {
        for (const s of subs) client.unsubscribe(s.full);
        subs.length = 0;
      },
      end() {
        client.end(true);
      },
    };
  }

  /* Connect, trying the given broker first and the other one if it fails. */
  function connect(preferred, onStatus) {
    if (params().get('local') === '1') return Promise.resolve(makeLocal(onStatus));
    const order = preferred === 1 ? [1, 0] : [0, 1];
    return new Promise((resolve, reject) => {
      let k = 0;
      const attempt = () => {
        if (k >= order.length) return reject(new Error('offline'));
        const b = order[k++];
        let settled = false;
        let net;
        const timer = setTimeout(() => {
          if (settled) return;
          settled = true;
          net.end();
          attempt();
        }, 9000);
        net = makeMqtt(b, (st) => {
          if (!settled && st === 'online') {
            settled = true;
            clearTimeout(timer);
            resolve(net);
          }
          if (settled) onStatus(st);
        });
      };
      attempt();
    });
  }

  root.NN_NET = { connect, BROKERS };
})(window);

;
/* Nuvva Nena app: screens, host loop and player client. */
(function () {
  'use strict';
  const { CARDS, FIELDS, ROLES } = window.NN_CARDS;
  const E = window.NN_ENGINE;
  const $app = document.getElementById('app');
  const $toast = document.getElementById('toast');
  const $modal = document.getElementById('modal');

  // ---------- small helpers ----------
  const LS = {
    get(k, d) {
      try {
        const v = JSON.parse(localStorage.getItem('nn_' + k));
        return v == null ? d : v;
      } catch (e) {
        return d;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem('nn_' + k, JSON.stringify(v));
      } catch (e) {}
    },
    del(k) {
      localStorage.removeItem('nn_' + k);
    },
  };
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const rid = (n) => {
    const a = new Uint8Array(n);
    crypto.getRandomValues(a);
    return [...a].map((x) => 'abcdefghijkmnpqrstuvwxyz23456789'[x % 32]).join('');
  };
  const rng = () => {
    const a = new Uint32Array(1);
    crypto.getRandomValues(a);
    return a[0] / 4294967296;
  };
  const CODE_LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ'; // no I, L, O
  const newCode = () =>
    Array.from({ length: 5 }, () => CODE_LETTERS[Math.floor(rng() * CODE_LETTERS.length)]).join('');
  const fieldDef = (k) => FIELDS.find((f) => f.key === k);
  // Photos are optional: js/photos.js lists the ones we have (slug -> credit)
  const PHOTOS = window.NN_PHOTOS || {};
  const photo = (c, cls) =>
    (window.NN_PHOTO_DATA || {})[c.slug] ? `<img class="${cls}" src="${window.NN_PHOTO_DATA[c.slug]}" alt="" loading="lazy" onerror="this.remove()">` : '';
  const initials = (name) =>
    name
      .replace(/^(Dr\.|\d+ Years)\s*/, '')
      .split(/\s+/)
      .filter((w) => /^[A-Za-z]/.test(w))
      .map((w) => w[0])
      .slice(-2)
      .join('')
      .toUpperCase();

  function fmt(field, v) {
    if (field === 'insta') return v + 'M';
    if (field === 'gross') return '₹' + Number(v).toLocaleString('en-IN') + ' Cr';
    return String(v);
  }

  function toast(msg, ms = 2600) {
    $toast.textContent = msg;
    $toast.classList.add('show');
    clearTimeout(toast.t);
    toast.t = setTimeout(() => $toast.classList.remove('show'), ms);
  }

  function modal(html, actions) {
    $modal.innerHTML = `<div class="sheet">${html}<div class="row end">${actions
      .map((a, i) => `<button class="btn ${a.cls || ''}" data-m="${i}">${esc(a.label)}</button>`)
      .join('')}</div></div>`;
    $modal.classList.remove('hidden');
    $modal.querySelectorAll('[data-m]').forEach((b) =>
      b.addEventListener('click', () => {
        $modal.classList.add('hidden');
        const a = actions[+b.dataset.m];
        if (a.fn) a.fn();
      })
    );
  }

  // ---------- sound ----------
  let muted = LS.get('muted', false);
  let audio;
  function beep(freq = 880, dur = 0.15, when = 0) {
    if (muted) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      const o = audio.createOscillator();
      const g = audio.createGain();
      o.frequency.value = freq;
      o.type = 'sine';
      g.gain.setValueAtTime(0.0001, audio.currentTime + when);
      g.gain.exponentialRampToValueAtTime(0.25, audio.currentTime + when + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + when + dur);
      o.connect(g).connect(audio.destination);
      o.start(audio.currentTime + when);
      o.stop(audio.currentTime + when + dur + 0.05);
    } catch (e) {}
  }
  const ding = () => {
    beep(880, 0.15);
    beep(1320, 0.2, 0.12);
    if (navigator.vibrate && !muted) navigator.vibrate(120);
  };
  const winSound = () => [523, 659, 784].forEach((f, i) => beep(f, 0.18, i * 0.1));

  // ---------- app state ----------
  // In ?local=1 test mode each tab is its own player
  const testTabs = new URLSearchParams(location.search).get('local') === '1';
  const me = {
    pid: (testTabs ? sessionStorage.getItem('nn_pid') : LS.get('pid', '')) || rid(10),
    name: LS.get('name', ''),
  };
  if (testTabs) sessionStorage.setItem('nn_pid', me.pid);
  else LS.set('pid', me.pid);

  let net = null;
  let netStatus = 'idle';
  let screen = 'home'; // home | connecting | lobby | game | closed
  let room = null; // { code, host, b }
  let view = null; // latest public state
  let myTop = null;
  let offset = 0; // host clock minus our clock
  let lastHeard = 0;
  let H = null; // host-only: { code, players, settings, game, spectators }
  let joinTimer = null;
  let prevKey = '';

  const isHost = () => room && room.host;
  const now = () => Date.now();
  const hostNow = () => Date.now() + offset;
  const params = new URLSearchParams(location.search);
  const localMode = params.get('local') === '1';

  // ---------- networking ----------
  async function connectNet(b) {
    if (net) return net;
    netStatus = 'connecting';
    net = await window.NN_NET.connect(b, (st) => {
      netStatus = st;
      renderStatus();
    });
    netStatus = 'online';
    return net;
  }

  function closeNet() {
    if (net) net.end();
    net = null;
    netStatus = 'idle';
  }

  function act(a) {
    a.pid = me.pid;
    if (isHost()) hostAction(a);
    else if (net) net.publish(`R/${room.code}/a`, a);
  }

  // ---------- host ----------
  function hostPublic() {
    return {
      ts: now(),
      code: H.code,
      hostId: me.pid,
      lobby: { players: H.players, settings: H.settings },
      game: H.game ? E.publicView(H.game) : null,
      spectators: H.spectators.length,
    };
  }

  function commit() {
    view = hostPublic();
    offset = 0;
    lastHeard = now();
    if (net) {
      net.publish(`R/${H.code}/s`, view, true);
      if (H.game) {
        for (const p of H.game.players) {
          net.publish(`R/${H.code}/p/${p.id}`, { top: E.topCard(H.game, p.id), n: p.pile.length }, true);
        }
      }
    }
    myTop = H.game ? E.topCard(H.game, me.pid) : null;
    LS.set('host', H);
    render();
  }

  function hostAction(a) {
    if (!H) return;
    const g = H.game;
    switch (a.t) {
      case 'join': {
        const name = String(a.name || 'Player').slice(0, 16);
        if (g && g.phase !== 'over') {
          const p = g.players.find((x) => x.id === a.pid);
          if (!p && !H.spectators.includes(a.pid)) H.spectators.push(a.pid);
          return commit();
        }
        const p = H.players.find((x) => x.id === a.pid);
        if (p) p.name = name;
        else if (H.players.length < E.MAX_PLAYERS) H.players.push({ id: a.pid, name });
        else if (!H.spectators.includes(a.pid)) H.spectators.push(a.pid);
        return commit();
      }
      case 'leave': {
        if (g && g.phase !== 'over') H.game = E.removePlayer(g, a.pid, now(), rng);
        H.players = H.players.filter((p) => p.id !== a.pid);
        H.spectators = H.spectators.filter((x) => x !== a.pid);
        return commit();
      }
      case 'choose': {
        if (!g) return;
        const next = E.chooseField(g, a.pid, a.field, rng, now());
        if (next !== g) {
          H.game = next;
          commit();
        }
        return;
      }
    }
  }

  function hostTick() {
    if (!H || !H.game) return;
    const g = H.game;
    const next = E.tick(g, rng, now());
    if (next !== g) {
      H.game = next;
      commit();
    }
  }

  let hostLoop = null;
  let beatLoop = null;
  function startHostLoops() {
    clearInterval(hostLoop);
    clearInterval(beatLoop);
    hostLoop = setInterval(hostTick, 250);
    beatLoop = setInterval(() => {
      if (H && net) {
        view = hostPublic();
        net.publish(`R/${H.code}/s`, view, true);
      }
    }, 8000);
  }

  async function hostStart(resume) {
    screen = 'connecting';
    render();
    try {
      if (resume) {
        H = resume;
        H.spectators = H.spectators || [];
      } else {
        H = { code: newCode(), players: [{ id: me.pid, name: me.name }], settings: { ...E.DEFAULT_SETTINGS }, game: null, spectators: [] };
      }
      await connectNet(resume ? (LS.get('room', {}).b || 0) : 0);
      room = { code: H.code, host: true, b: net.brokerIndex };
      LS.set('room', { ...room, at: now() });
      net.subscribe(`R/${H.code}/a`, (topic, a) => hostAction(a));
      startHostLoops();
      screen = H.game ? 'game' : 'lobby';
      commit();
    } catch (e) {
      screen = 'home';
      H = null;
      render();
      toast("Couldn't connect. Check your internet and try again.", 4000);
    }
  }

  function hostClose() {
    if (net && H) {
      net.publish(`R/${H.code}/s`, { ts: now(), code: H.code, closed: true }, false);
      net.publish(`R/${H.code}/s`, null, true);
      if (H.game) for (const p of H.game.players) net.publish(`R/${H.code}/p/${p.id}`, null, true);
    }
    clearInterval(hostLoop);
    clearInterval(beatLoop);
    LS.del('host');
    LS.del('room');
    setTimeout(closeNet, 300);
    H = null;
    room = null;
    view = null;
    screen = 'home';
    history.replaceState(null, '', location.pathname + (localMode ? '?local=1' : ''));
    render();
  }

  function hostStartGame() {
    const err = E.canStart(H.players, H.settings);
    if (err) return toast(err, 3500);
    H.game = E.newGame(H.players, H.settings, rng, now(), new Date().getFullYear());
    H.spectators = [];
    commit();
  }

  function hostBackToLobby() {
    H.game = null;
    commit();
  }

  function hostEndNow() {
    if (!H.game || H.game.phase === 'over') return;
    H.game = E.finish(JSON.parse(JSON.stringify(H.game)), 'host');
    commit();
  }

  function hostSkip() {
    if (!H.game || (H.game.phase !== 'choose' && H.game.phase !== 'tiebreak')) return;
    H.game = E.autoChoose(H.game, rng, now());
    commit();
  }

  // ---------- player client ----------
  async function clientJoin(code, b) {
    screen = 'connecting';
    render();
    try {
      await connectNet(b);
    } catch (e) {
      screen = 'home';
      render();
      return toast("Couldn't connect. Check your internet and try again.", 4000);
    }
    room = { code, host: false, b: net.brokerIndex };
    LS.set('room', { ...room, at: now() });
    view = null;
    myTop = null;
    net.subscribe(`R/${code}/s`, (t, msg) => onState(msg));
    net.subscribe(`R/${code}/p/${me.pid}`, (t, msg) => {
      myTop = msg.top;
      render();
    });
    const sendJoin = () => act({ t: 'join', name: me.name });
    sendJoin();
    clearInterval(joinTimer);
    let tries = 0;
    joinTimer = setInterval(() => {
      tries++;
      if (view && (inLobby() || inGame() || view.game)) {
        clearInterval(joinTimer);
        return;
      }
      if (tries === 4) render();
      sendJoin();
    }, 2000);
    render();
  }

  function onState(msg) {
    if (!msg || msg.code !== room.code) return;
    if (msg.closed) {
      clearInterval(joinTimer);
      LS.del('room');
      screen = 'closed';
      view = null;
      closeNet();
      return render();
    }
    if (view && msg.ts < view.ts) return;
    const wasIn = inLobby();
    offset = msg.ts - now();
    lastHeard = now();
    view = msg;
    if (wasIn && !view.game && !inLobby()) {
      // The host removed us from the lobby
      clearInterval(joinTimer);
      LS.del('room');
      closeNet();
      room = null;
      view = null;
      screen = 'home';
      prevKey = '';
      toast('The host removed you from the room', 4000);
    } else if (!wasIn && !view.game && !inLobby() && view.lobby.players.length < E.MAX_PLAYERS) {
      // Watched the last game: take a seat for the next one
      act({ t: 'join', name: me.name });
    }
    render();
  }

  function clientLeave() {
    act({ t: 'leave' });
    clearInterval(joinTimer);
    LS.del('room');
    setTimeout(closeNet, 300);
    room = null;
    view = null;
    screen = 'home';
    history.replaceState(null, '', location.pathname + (localMode ? '?local=1' : ''));
    render();
  }

  // ---------- derived ----------
  const inLobby = () => view && view.lobby && view.lobby.players.some((p) => p.id === me.pid);
  const inGame = () => view && view.game && view.game.players.some((p) => p.id === me.pid);
  const gp = (pid) => view.game.players.find((p) => p.id === pid);
  const pname = (pid) => {
    const p = view && view.game && gp(pid);
    return p ? (p.id === me.pid ? 'You' : p.name) : '?';
  };

  // ---------- rendering ----------
  function render() {
    if (view && view.game && room) screen = 'game';
    else if (view && room && screen !== 'connecting') screen = 'lobby';
    else if (view && room) screen = 'lobby';

    const key = screen;
    if (screen === 'home') {
      if (prevKey !== 'home') renderHome();
    } else if (screen === 'connecting') {
      $app.innerHTML = `<div class="center"><div class="logo small">నువ్వా నేనా</div><p class="muted">Connecting…</p>${
        room && !isHost() ? `<p class="muted small">Looking for room ${esc(room.code)}. Check the code, and make sure the host has the app open.</p>` : ''
      }<button class="btn ghost" id="cancel">Cancel</button></div>`;
      document.getElementById('cancel').onclick = () => {
        closeNet();
        room = null;
        screen = 'home';
        render();
      };
    } else if (screen === 'closed') {
      $app.innerHTML = `<div class="center"><div class="logo small">నువ్వా నేనా</div><p>The host closed the room.</p><button class="btn gold" id="home">Back to start</button></div>`;
      document.getElementById('home').onclick = () => {
        screen = 'home';
        history.replaceState(null, '', location.pathname + (localMode ? '?local=1' : ''));
        render();
      };
    } else if (screen === 'lobby') {
      renderLobby();
    } else if (screen === 'game') {
      renderGame();
    }
    prevKey = key;
    renderStatus();
  }

  function renderStatus() {
    let el = document.getElementById('netbar');
    if (!el) {
      el = document.createElement('div');
      el.id = 'netbar';
      document.body.appendChild(el);
    }
    let msg = '';
    if (room && netStatus === 'reconnecting') msg = 'Reconnecting…';
    else if (room && !isHost() && view && now() - lastHeard > 25000) msg = 'The host seems offline. Waiting for them to come back…';
    el.textContent = msg;
    el.className = msg ? 'show' : '';
  }

  function topBar(extra = '') {
    return `<header class="top"><div class="logo small">నువ్వా నేనా</div><div class="row gap">${extra}<button class="icon" id="howto" title="How to play">?</button><button class="icon" id="mute" title="Sound">${
      muted ? '🔇' : '🔊'
    }</button></div></header>`;
  }

  function bindTop() {
    const h = document.getElementById('howto');
    if (h) h.onclick = showHowTo;
    const m = document.getElementById('mute');
    if (m)
      m.onclick = () => {
        muted = !muted;
        LS.set('muted', muted);
        m.textContent = muted ? '🔇' : '🔊';
      };
  }

  function renderHome() {
    const r = (params.get('r') || '').toUpperCase().replace(/[^A-Z]/g, '');
    const saved = LS.get('room', null);
    const savedHost = LS.get('host', null);
    const canResume = saved && saved.host && savedHost && savedHost.code === saved.code;
    $app.innerHTML = `
      ${topBar()}
      <main class="home">
        <div class="hero">
          <img class="biglogo" src="logo.webp" alt="Nuvva Nena" width="240" height="237">
          <div class="tag">Nuvva Nena · the Telugu cinema card battle</div>
        </div>
        <label class="lbl" for="name">Your name</label>
        <input id="name" maxlength="16" autocomplete="nickname" placeholder="Type your name" value="${esc(me.name)}">
        ${
          r
            ? `<button class="btn gold big" id="joinlink">Join room ${esc(r)}</button>
               <button class="btn ghost" id="notlink">Create my own room instead</button>`
            : `<button class="btn gold big" id="create">Create a room</button>
               ${canResume ? `<button class="btn ghost" id="resume">Resume room ${esc(saved.code)}</button>` : ''}
               <div class="divider"><span>or join with a code</span></div>
               <div class="row gap"><input id="code" maxlength="8" placeholder="ABCDE" autocapitalize="characters" class="code-in"><button class="btn" id="join">Join</button></div>`
        }
        <button class="link" id="howto2">How to play</button>
        <p class="muted small foot">2 to 6 players, one phone each. No accounts. Add it to your home screen to use it like an app.</p>
      </main>`;
    bindTop();
    document.getElementById('howto2').onclick = showHowTo;
    const nameOk = () => {
      const n = document.getElementById('name').value.trim();
      if (!n) {
        toast('Type your name first');
        document.getElementById('name').focus();
        return false;
      }
      me.name = n.slice(0, 16);
      LS.set('name', me.name);
      return true;
    };
    const go = (id, fn) => {
      const el = document.getElementById(id);
      if (el) el.onclick = fn;
    };
    go('create', () => nameOk() && hostStart(null));
    go('resume', () => nameOk() && hostStart(LS.get('host', null)));
    go('joinlink', () => nameOk() && clientJoin(r, +(params.get('b') || 0)));
    go('notlink', () => {
      history.replaceState(null, '', location.pathname + (localMode ? '?local=1' : ''));
      params.delete('r');
      prevKey = '';
      renderHome();
    });
    go('join', () => {
      const c = document.getElementById('code').value.toUpperCase().replace(/[^A-Z]/g, '');
      if (c.length !== 5) return toast('Room codes have 5 letters');
      if (nameOk()) clientJoin(c, 0);
    });
    const codeIn = document.getElementById('code');
    if (codeIn) codeIn.onkeydown = (e) => e.key === 'Enter' && document.getElementById('join').click();
  }

  function shareLink() {
    const u = new URL(location.href);
    u.search = '';
    u.searchParams.set('r', room.code);
    u.searchParams.set('b', String(room.b || 0));
    if (localMode) u.searchParams.set('local', '1');
    return u.toString();
  }

  const SETTING_LABELS = {
    mode: { label: 'Game type', fmt: (v) => (v === 'timed' ? 'Timed' : 'Untimed') },
    minutes: { label: 'Game length', fmt: (v) => v + ' minutes' },
    roundCap: { label: 'Round limit', fmt: (v) => v + ' rounds' },
    flop: { label: 'Quick game', fmt: (v) => (v ? 'On' : 'Off (classic)') },
    compare: { label: 'Compare with', fmt: (v) => (v === 'all' ? 'Everyone' : 'Next player only') },
    cardsPerPlayer: { label: 'Cards each', fmt: (v) => (v ? String(v) : 'Auto') },
    turnSecs: { label: 'Turn timer', fmt: (v) => (v ? v + ' seconds' : 'Off') },
  };

  function settingsRows(s, editable) {
    const keys = ['mode', s.mode === 'timed' ? 'minutes' : 'roundCap', 'flop', 'compare', 'cardsPerPlayer', 'turnSecs'];
    return keys
      .map((k) => {
        const L = SETTING_LABELS[k];
        if (!editable) return `<div class="set"><span>${L.label}</span><b>${esc(L.fmt(s[k]))}</b></div>`;
        const opts = E.SETTING_CHOICES[k]
          .map((v) => `<option value="${esc(JSON.stringify(v))}" ${v === s[k] ? 'selected' : ''}>${esc(L.fmt(v))}</option>`)
          .join('');
        return `<label class="set"><span>${L.label}</span><select data-set="${k}">${opts}</select></label>`;
      })
      .join('');
  }

  function renderLobby() {
    const L = view.lobby;
    const host = isHost();
    const n = L.players.length;
    const per = E.cardsFor(L.settings, Math.max(2, n));
    const mins = E.estimateMinutes(Math.max(2, n), L.settings);
    const meIn = inLobby();
    $app.innerHTML = `
      ${topBar()}
      <main class="lobby">
        <div class="codebox">
          <div class="muted small">Room code</div>
          <div class="code" id="roomcode">${esc(room.code)}</div>
          <div class="row gap center-row">
            <button class="btn" id="copy">Copy link</button>
            ${navigator.share ? '<button class="btn" id="share">Share</button>' : ''}
          </div>
        </div>
        <h3>Players <span class="muted">${n} of ${E.MAX_PLAYERS}</span></h3>
        <ul class="plist">
          ${L.players
            .map(
              (p) => `<li><span class="dot"></span>${esc(p.name)}${p.id === view.hostId ? ' <span class="chip">Host</span>' : ''}${
                p.id === me.pid ? ' <span class="chip you">You</span>' : ''
              }${host && p.id !== me.pid ? `<button class="link danger" data-kick="${esc(p.id)}">Remove</button>` : ''}</li>`
            )
            .join('')}
        </ul>
        ${!meIn && !host ? '<p class="muted small">The room is full. You can watch once the game starts.</p>' : ''}
        <h3>Game settings</h3>
        <div class="settings">${settingsRows(L.settings, host)}</div>
        <p class="hint">${n} of 6 players · ${per} cards each${
          L.settings.flop ? '' : ''
        } · about ${mins} minutes${L.settings.mode === 'untimed' && !L.settings.flop ? ' (most cards at the round limit wins)' : ''}</p>
        ${
          host
            ? `<button class="btn gold big" id="start" ${n < 2 ? 'disabled' : ''}>${n < 2 ? 'Waiting for players…' : 'Start game'}</button>
               <button class="btn ghost" id="close">Close room</button>`
            : `<p class="muted center-text">Waiting for the host to start…</p><button class="btn ghost" id="leave">Leave room</button>`
        }
      </main>`;
    bindTop();
    const link = shareLink();
    document.getElementById('copy').onclick = () => {
      (navigator.clipboard ? navigator.clipboard.writeText(link) : Promise.reject())
        .then(() => toast('Link copied'))
        .catch(() => modal(`<p>Copy this link:</p><p class="mono">${esc(link)}</p>`, [{ label: 'Done' }]));
    };
    const sh = document.getElementById('share');
    if (sh) sh.onclick = () => navigator.share({ title: 'Nuvva Nena', text: `Join my Nuvva Nena room ${room.code}`, url: link }).catch(() => {});
    if (host) {
      $app.querySelectorAll('[data-set]').forEach((sel) =>
        sel.addEventListener('change', () => {
          H.settings[sel.dataset.set] = JSON.parse(sel.value);
          H.settings = E.sanitizeSettings(H.settings);
          commit();
        })
      );
      $app.querySelectorAll('[data-kick]').forEach((b) =>
        b.addEventListener('click', () => {
          H.players = H.players.filter((p) => p.id !== b.dataset.kick);
          commit();
        })
      );
      document.getElementById('start').onclick = hostStartGame;
      document.getElementById('close').onclick = () =>
        modal('<p>Close the room for everyone?</p>', [{ label: 'Cancel', cls: 'ghost' }, { label: 'Close room', cls: 'danger', fn: hostClose }]);
    } else {
      document.getElementById('leave').onclick = clientLeave;
    }
  }

  function cardHTML(id, opts = {}) {
    if (id == null) return `<div class="card back"><div class="back-logo">నువ్వా<br>నేనా</div></div>`;
    const c = CARDS[id];
    const role = ROLES[c.role];
    const year = (view && view.game && view.game.year) || new Date().getFullYear();
    const tag = opts.clickable ? 'button' : 'div';
    const tiles = FIELDS.map((f, i) => {
      const v = fmt(f.key, E.value(id, f.key, year));
      const hl = opts.field === f.key ? ' hl' : '';
      const data = opts.clickable ? `data-field="${f.key}"` : '';
      if (i === FIELDS.length - 1)
        return `<${tag} class="tile wide${hl}" ${data}><span class="tl">${f.icon} ${f.label}</span><span class="tv">${v}</span></${tag}>`;
      return `<${tag} class="tile${hl}" ${data}><span class="ti">${f.icon}</span><span class="tv">${v}</span><span class="tl">${f.label}</span></${tag}>`;
    }).join('');
    return `<div class="card ${opts.clickable ? 'pick' : ''}" style="--rc:${role.color}">
      <div class="cban"><div class="cinit">${esc(initials(c.name))}</div>${photo(c, 'cph')}
        <div class="cover"><div class="cname">${esc(c.name)}</div>${c.full ? `<div class="cfull">${esc(c.full)}</div>` : ''}<div class="crole">${role.label}</div></div></div>
      <div class="tiles">${tiles}</div></div>`;
  }

  function miniCard(play, field, cls, delay) {
    const c = CARDS[play.card];
    const anim = delay != null;
    const face = `<div class="mini ${cls}" style="--rc:${ROLES[c.role].color}">${photo(c, 'mph')}<div class="who">${esc(pname(play.pid))}</div><div class="mname">${esc(
      c.name
    )}</div><div class="mval">${fmt(field, play.value)}</div></div>`;
    if (!anim) return face;
    return `<div class="miniflip" data-pid="${esc(play.pid)}" data-card="${play.card}" style="animation-delay:${delay}ms"><div class="mback"><span>నువ్వా<br>నేనా</span></div>${face}</div>`;
  }

  function playersStrip(g, before) {
    return `<div class="strip">${g.players
      .map((p, i) => {
        const shown = before && before[p.id] != null ? before[p.id] : p.count;
        const showOut = p.out && !(before && before[p.id]);
        const cls = [p.out ? 'out' : '', (g.phase === 'choose' && i === g.turn) || (g.phase === 'tiebreak' && g.tb && g.tb.picker === p.id) ? 'turn' : '', p.id === me.pid ? 'me' : ''].join(' ');
        return `<div class="pchip ${cls}" data-pid="${esc(p.id)}"><div class="pn">${esc(p.id === me.pid ? 'You' : p.name)}</div><div class="pc" data-after="${
          p.out ? (p.left ? 'Left' : 'Out') : p.count + ' 🂠'
        }">${showOut ? (p.left ? 'Left' : 'Out') : shown + ' 🂠'}</div></div>`;
      })
      .join('')}</div>`;
  }

  function renderGame() {
    const g = view.game;
    const rkey = [g.phase, g.round, g.tb ? g.tb.steps.length : 0, myTop, g.players.map((p) => p.count + (p.out ? 'x' : '')).join(','), g.pot, !!g.result, muted].join('|');
    if (renderGame.rkey === rkey && document.querySelector('main.game')) return updateTimers();
    renderGame.rkey = rkey;
    const meP = gp(me.pid);
    const spectator = !meP;
    const active = g.players[g.turn];
    const tbPicker = g.phase === 'tiebreak' && g.tb ? g.tb.picker : null;
    const myTurn = (g.phase === 'choose' && active && active.id === me.pid) || tbPicker === me.pid;
    const host = isHost();

    // Sound cues on phase changes
    const k = `${g.phase}:${g.round}:${g.tb ? g.tb.steps.length : 0}`;
    if (renderGame.k !== k) {
      if (myTurn) ding();
      if (g.phase === 'over' && g.result && g.result.winners.includes(me.pid)) winSound();
      renderGame.k = k;
    }

    const meta =
      g.settings.mode === 'timed'
        ? `<span class="pill" data-timer="ends">⏱ --:--</span>`
        : `<span class="pill">Round ${g.round}${g.settings.flop ? '' : '/' + g.settings.roundCap}</span>`;
    const hostMenu = host && g.phase !== 'over' ? '<button class="icon" id="hmenu" title="Host controls">⋯</button>' : '';

    let body = '';
    if (g.phase === 'over') {
      body = renderOver(g);
    } else if (g.phase === 'reveal') {
      body = renderReveal(g);
    } else if (g.phase === 'tiebreak') {
      const inTie = g.tb.inPlay.includes(me.pid);
      const status = myTurn
        ? `<div class="status mine">Tie-break! Pick a stat from your next card <span data-timer="turn"></span></div>`
        : `<div class="status"><b>${esc(pname(tbPicker))}</b> is picking the tie-break stat… <span data-timer="turn"></span></div>`;
      body = `<div class="reveal">${renderSteps(g.tb.steps)}</div>${status}${
        inTie ? drawnCard(myTop, myTurn) + `<p class="muted small center-text">Your next card</p>` : ''
      }`;
    } else {
      const status = myTurn
        ? `<div class="status mine">Your turn! Pick your strongest stat <span data-timer="turn"></span></div>`
        : `<div class="status"><b>${esc(active.name)}</b> is choosing a stat… <span data-timer="turn"></span></div>`;
      let mine;
      if (spectator) mine = '<p class="muted center-text">You are watching this game.</p>';
      else if (meP.out) mine = `<p class="muted center-text">You're out of cards. Watching the rest of the game.</p>`;
      else mine = drawnCard(myTop, myTurn);
      body = `${status}${mine}${!spectator && !meP.out ? `<p class="muted small center-text">Your top card · ${meP.count} in your pile</p>` : ''}`;
    }

    const potNote =
      g.pot > 0 && g.phase !== 'over' ? `<div class="potnote">${g.pot} tied card${g.pot > 1 ? 's' : ''} waiting for the next winner</div>` : '';

    const before = g.phase === 'reveal' ? countsBefore(g) : null;
    $app.innerHTML = `${topBar(meta + hostMenu)}<main class="game">${playersStrip(g, before)}${potNote}${body}
      ${g.phase !== 'over' ? `<button class="link muted small" id="leaveg">${host ? 'Close room' : 'Leave game'}</button>` : ''}</main>`;
    bindTop();

    $app.querySelectorAll('[data-field]').forEach((b) =>
      b.addEventListener('click', () => {
        $app.querySelectorAll('[data-field]').forEach((x) => (x.disabled = true));
        b.classList.add('hl');
        act({ t: 'choose', field: b.dataset.field });
      })
    );
    const lg = document.getElementById('leaveg');
    if (lg)
      lg.onclick = () =>
        host
          ? modal('<p>Close the room? The game ends for everyone.</p>', [{ label: 'Cancel', cls: 'ghost' }, { label: 'Close room', cls: 'danger', fn: hostClose }])
          : modal('<p>Leave the game? Your cards go to the next round\'s winner.</p>', [{ label: 'Stay', cls: 'ghost' }, { label: 'Leave', cls: 'danger', fn: clientLeave }]);
    const hm = document.getElementById('hmenu');
    if (hm)
      hm.onclick = () =>
        modal('<h3>Host controls</h3><p class="muted small">Skip picks a random stat for the player whose turn it is.</p>', [
          { label: 'Cancel', cls: 'ghost' },
          { label: 'Skip turn', fn: hostSkip },
          { label: 'End game now', cls: 'danger', fn: hostEndNow },
        ]);
    $app.querySelectorAll('[data-again]').forEach((b) => (b.onclick = hostBackToLobby));
    $app.querySelectorAll('[data-close]').forEach((b) => (b.onclick = hostClose));
    $app.querySelectorAll('[data-leave]').forEach((b) => (b.onclick = clientLeave));
    if (g.phase === 'reveal') scheduleFly(g);
    updateTimers();
  }

  // ---------- animations ----------
  let lastDrawn = null;
  function drawnCard(id, clickable) {
    const fresh = id != null && id !== lastDrawn;
    lastDrawn = id;
    return `<div class="drawwrap"><div class="deckpile"></div><div class="flipcard ${fresh ? 'draw' : ''}"><div class="fback"><div class="back-logo">నువ్వా<br>నేనా</div></div><div class="ffront">${cardHTML(
      id,
      { clickable }
    )}</div></div></div>`;
  }

  // Card counts as they were before this round's cards moved
  function countsBefore(g) {
    const L = g.last;
    const out = {};
    if (!L) return out;
    for (const p of g.players) out[p.id] = p.count;
    for (const st of L.steps) for (const pl of st.plays) if (out[pl.pid] != null) out[pl.pid] += 1;
    if (L.winner && out[L.winner] != null) out[L.winner] -= L.taken;
    return out;
  }

  // Timing of the reveal, shared by the CSS delays and the fly step
  const FLIP_GAP = 220;
  const STEP_GAP = 900;
  function revealTimes(L) {
    let t = 150;
    const steps = L.steps.map((st) => {
      const start = t;
      t += st.plays.length * FLIP_GAP + (st.plays.length ? STEP_GAP : 0);
      return start;
    });
    return { steps, banner: t, fly: t + 1700 };
  }

  let flyTimer = null;
  function scheduleFly(g) {
    clearTimeout(flyTimer);
    const L = g.last;
    if (!L) return;
    const T = revealTimes(L);
    flyTimer = setTimeout(() => flyToWinner(L), T.fly);
  }

  function flyToWinner(L) {
    const flipped = [...document.querySelectorAll('.reveal .miniflip')];
    const target = L.winner ? document.querySelector(`.pchip[data-pid="${CSS.escape(L.winner)}"]`) : null;
    flipped.forEach((el, i) => {
      const isFlop = L.flop && String(L.flop.card) === el.dataset.card;
      const r = el.getBoundingClientRect();
      let dx = 0;
      let dy = 260;
      if (target && !isFlop) {
        const t = target.getBoundingClientRect();
        dx = t.left + t.width / 2 - (r.left + r.width / 2);
        dy = t.top + t.height / 2 - (r.top + r.height / 2);
      }
      el.style.animation = 'none';
      el.style.transition = `transform .75s cubic-bezier(.5,-0.2,.6,1) ${i * 90}ms, opacity .75s ease ${i * 90}ms`;
      el.style.transform = `translate(${dx}px, ${dy}px) scale(${isFlop ? 0.6 : 0.25}) rotate(${isFlop ? 25 : -8}deg)`;
      el.style.opacity = '0';
    });
    setTimeout(() => {
      document.querySelectorAll('.pchip .pc').forEach((pc) => {
        if (pc.textContent !== pc.dataset.after) {
          pc.textContent = pc.dataset.after;
          pc.parentElement.classList.add('bump');
        }
      });
      if (target) target.classList.add('gotcards');
      if (L.winner === me.pid) winSound();
    }, 750 + flipped.length * 90);
  }

  function stepHead(st, si) {
    const f = fieldDef(st.field);
    const who = esc(pname(st.picker));
    const verb = si === 0 ? 'chose' : 'picked';
    const pre = si === 0 ? '' : `<span class="tbtag">Tie-break ${si}</span> `;
    if (si > 0) return `<div class="rhead">${pre}Next cards on <b>${f.icon} ${f.label}</b></div>`;
    return `<div class="rhead">${pre}${who} ${verb} <b>${f.icon} ${f.label}</b>${f.lower ? ' (earlier wins)' : ''}${
      st.auto ? ' <span class="muted small">(time ran out, random pick)</span>' : ''
    }</div>`;
  }

  function renderSteps(steps, flop, times) {
    return steps
      .map((st, si) => {
        const base = times ? times.steps[si] : null;
        if (st.walkover) return `<div class="tieline">${esc(pname(st.walkover))} is the only one left with cards, so they take it.</div>`;
        const cards = st.plays
          .map((p) => {
            let cls = '';
            if (st.tied.includes(p.pid)) cls = 'tie';
            else if (p.value === st.best && !st.tied.length) cls = 'win';
            if (flop && flop.card === p.card) cls += ' flop';
            return miniCard(p, st.field, cls, base == null ? null : base + st.plays.indexOf(p) * FLIP_GAP);
          })
          .join('');
        const tdelay = base == null ? '' : ` style="animation-delay:${base + st.plays.length * FLIP_GAP + 200}ms"`;
        const tie = st.tied.length
          ? `<div class="tieline fadein"${tdelay}>Tie between ${st.tied.map((x) => esc(pname(x))).join(' and ')}! Cards set aside. Their next cards decide, on the same stat.</div>`
          : '';
        return `${stepHead(st, si)}<div class="minis">${cards}</div>${tie}`;
      })
      .join('');
  }

  function renderReveal(g) {
    const L = g.last;
    if (!L) return '';
    const T = revealTimes(L);
    const steps = renderSteps(L.steps, L.flop, T);
    let banner;
    if (L.winner) {
      const w = L.winner === me.pid;
      const own = L.steps.reduce((a, st) => a + st.plays.filter((p) => p.pid === L.winner).length, 0);
      const gain = L.taken - own;
      const dec = L.steps.filter((st) => st.plays.length > 1 && !st.tied.length).pop();
      let why = '';
      if (dec) {
        const f = fieldDef(dec.field);
        const wp = dec.plays.find((p) => p.pid === L.winner);
        const others = dec.plays.filter((p) => p.pid !== L.winner);
        why = `<div class="why">${esc(CARDS[wp.card].name)}'s <b>${fmt(dec.field, wp.value)}</b> is the ${f.lower ? 'earliest' : 'highest'} ${f.label.toLowerCase()}${
          others.length ? ` · beats ${others.map((p) => `${p.pid === me.pid ? 'your' : esc(pname(p.pid)) + "'s"} ${fmt(dec.field, p.value)}`).join(', ')}` : ''
        }</div>`;
      } else {
        why = `<div class="why">The only player left in the tie-break</div>`;
      }
      banner = `<div class="banner win ${w ? 'me' : ''}" style="animation-delay:${T.banner}ms"><div class="crown">👑</div><div class="bt">${
        w ? 'You win the round!' : esc(pname(L.winner)) + ' wins the round!'
      }</div>${why}<div class="gain">+${gain} card${gain === 1 ? '' : 's'}${L.potIn ? ` (including ${L.potIn} from the tie pile)` : ''}</div></div>`;
    } else {
      banner = `<div class="banner win" style="animation-delay:${T.banner}ms">Still tied. ${L.potLeft} cards wait for the next winner.</div>`;
    }
    const ff = L.flop ? fieldDef(L.flop.field) : null;
    const flopNote = L.flop
      ? `<div class="muted small center-text fadein" style="animation-delay:${T.banner + 300}ms">${esc(CARDS[L.flop.card].name)} had the weakest ${ff.label.toLowerCase()} and leaves the game.</div>`
      : '';
    return `<div class="reveal">${steps}${banner}${flopNote}
      <div class="bar"><div class="fill" data-timer="reveal"></div></div></div>`;
  }

  function renderOver(g) {
    const R = g.result;
    const reasons = {
      last: `${esc(pname(R.winners[0]))} ${R.winners[0] === me.pid ? 'are' : 'is'} the last one holding cards!`,
      cap: 'Round limit reached. Most cards wins.',
      time: "Time's up. Most cards wins.",
      host: 'The host ended the game. Most cards wins.',
    };
    const medals = ['🥇', '🥈', '🥉'];
    let place = 0;
    let prev = null;
    const rows = R.ranking
      .map((r, i) => {
        const k = r.cards + ':' + (r.cards ? 0 : r.outRound);
        if (k !== prev) place = i;
        prev = k;
        return `<tr class="${r.id === me.pid ? 'me' : ''}"><td>${medals[place] || place + 1}</td><td>${esc(r.id === me.pid ? r.name + ' (you)' : r.name)}</td><td>${r.cards}</td></tr>`;
      })
      .join('');
    const iWon = R.winners.includes(me.pid);
    const title = R.winners.length > 1 ? 'Shared win!' : iWon ? 'You win! 🎉' : `${esc(pname(R.winners[0]))} wins!`;
    return `<div class="over"><h2>${title}</h2><p class="muted">${reasons[R.reason] || ''}</p>
      <table class="rank"><thead><tr><th></th><th>Player</th><th>Cards</th></tr></thead><tbody>${rows}</tbody></table>
      ${
        isHost()
          ? '<button class="btn gold big" data-again>Play again</button><button class="btn ghost" data-close>Close room</button>'
          : '<p class="muted center-text">Waiting for the host…</p><button class="btn ghost" data-leave>Leave room</button>'
      }</div>`;
  }

  function updateTimers() {
    if (!view || !view.game) return;
    const g = view.game;
    const t = hostNow();
    document.querySelectorAll('[data-timer]').forEach((el) => {
      const kind = el.dataset.timer;
      if (kind === 'ends') {
        const left = Math.max(0, g.endsAt - t);
        const m = Math.floor(left / 60000);
        const s = Math.floor((left % 60000) / 1000);
        el.textContent = `⏱ ${m}:${String(s).padStart(2, '0')}`;
        el.classList.toggle('warn', left < 30000);
      } else if (kind === 'turn') {
        if (!g.deadline || (g.phase !== 'choose' && g.phase !== 'tiebreak')) return (el.textContent = '');
        const left = Math.max(0, Math.ceil((g.deadline - t) / 1000));
        el.textContent = `${left}s`;
        el.className = left <= 5 ? 'warn' : '';
        const isMine = g.phase === 'tiebreak' ? g.tb && g.tb.picker === me.pid : g.players[g.turn] && g.players[g.turn].id === me.pid;
        if (isMine && left <= 3 && left > 0 && updateTimers.tick !== left) {
          updateTimers.tick = left;
          beep(660, 0.05);
        }
      } else if (kind === 'reveal') {
        const total = E.REVEAL_MS;
        const left = Math.max(0, g.revealUntil - t);
        el.style.width = (100 * left) / total + '%';
      }
    });
    renderStatus();
  }
  setInterval(updateTimers, 250);

  function showCredits() {
    const rows = CARDS.filter((c) => PHOTOS[c.slug])
      .map((c) => `<li><b>${esc(c.name)}</b>: ${esc(PHOTOS[c.slug])}</li>`)
      .join('');
    modal(`<h3>Photo credits</h3><p class="muted small">Photos from Wikimedia Commons, used under their free licences and cropped.</p><ul class="credits">${rows}</ul>`, [{ label: 'Close', cls: 'gold' }]);
  }

  function showHowTo() {
    modal(
      `<h3>How to play</h3>
      <ol class="rules">
        <li>Everyone gets a pile of face-down cards. You only see your top card.</li>
        <li>Turns go clockwise. On your turn, pick the stat on your top card you think will beat everyone.</li>
        <li>Everyone shows their top card. The highest value on that stat wins: the winner keeps their own card and takes everyone else's, all to the bottom of their pile. For <b>Debut year</b>, the earliest year wins.</li>
        <li><b>Tie at the top?</b> The tied cards are set aside and the tied players show their next cards, compared on the same stat. The winner takes everything.</li>
        <li><b>Quick game</b> (optional, off by default): the weakest card of each round leaves the game instead of going to the winner, so the deck shrinks and games finish faster.</li>
        <li>Run out of cards and you are out. The last player holding cards wins.</li>
        <li><b>Timed game:</b> most cards when the clock runs out wins. <b>Untimed:</b> play until one player is left, or until the round limit, when the most cards wins.</li>
      </ol>
      <p class="muted small">Stats: Movies (Telugu films), Debut year (first Telugu film), Age, Hits, Awards (Nandi + Filmfare South + National), Instagram followers (millions), Top grosser (₹ crore, worldwide gross of their biggest Telugu film). Numbers are rounded and some are estimates.</p>${
        Object.values(PHOTOS).some(Boolean) ? '<button class="link" id="credits">Photo credits</button>' : ''
      }`,
      [{ label: 'Got it', cls: 'gold' }]
    );
    const cr = document.getElementById('credits');
    if (cr) cr.onclick = showCredits;
  }

  // ---------- boot ----------
  function boot() {
    const saved = LS.get('room', null);
    const fresh = saved && now() - (saved.at || 0) < 3 * 3600 * 1000;
    const linkCode = (params.get('r') || '').toUpperCase().replace(/[^A-Z]/g, '');
    if (fresh && !saved.host && me.name && (!linkCode || linkCode === saved.code)) {
      // Reloaded mid-game: go straight back in
      return clientJoin(saved.code, saved.b || 0);
    }
    render();
  }
  boot();

  // For automated tests
  window.__nn = { get view() { return view; }, get myTop() { return myTop; }, me, get H() { return H; }, cardHTML };
})();
