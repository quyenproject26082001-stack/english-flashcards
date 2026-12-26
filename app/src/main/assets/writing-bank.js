// Original practice tasks. All figures and locations are fictional.
const academicReports = [
  {
    id: "commute",
    type: "Line graph",
    name: "Đi làm bằng xe đạp",
    prompt:
      "The graph shows the percentage of workers who cycled to work in three towns between 2000 and 2020.",
    vi: "So sánh tỷ lệ người lao động đi làm bằng xe đạp tại ba thị trấn từ 2000 đến 2020.",
    visual: {
      kind: "line",
      title: "Workers cycling to work (%)",
      labels: ["2000", "2005", "2010", "2015", "2020"],
      rows: [
        ["Ashton", 10, 15, 20, 30, 40],
        ["Bayton", 30, 30, 25, 20, 15],
        ["Clifton", 5, 10, 15, 20, 25],
      ],
    },
    plan: [
      "Giới thiệu đại lượng, địa điểm và thời gian.",
      "Nêu sự đảo ngôi giữa Ashton và Bayton.",
      "Đối chiếu hai nơi tăng và tốc độ tăng.",
      "Mô tả nơi giảm và mốc bằng nhau năm 2015.",
    ],
    language: [
      "overtook · vượt qua",
      "percentage points · điểm phần trăm",
      "Trong mệnh đề với while, đặt hai xu hướng trái chiều ở cùng thì quá khứ.",
    ],
    sample: [
      "The line graph compares the proportions of employees who travelled to work by bicycle in Ashton, Bayton and Clifton at five points over a twenty-year period.",
      "Overall, cycling became more common in Ashton and Clifton, whereas the opposite was true in Bayton. Ashton overtook Bayton to become the town with the highest proportion of cyclists by the end of the period.",
      "In 2000, one in ten workers in Ashton cycled to work, twice the figure for Clifton. Both shares rose by five percentage points every five years until 2010, when they reached 20% and 15% respectively. Growth then accelerated in Ashton, where the figure doubled over the following decade. In Clifton, it continued at the same pace, reaching 25% in 2020.",
      "By contrast, Bayton began at 30% and remained at this level in 2005. The proportion subsequently fell by five percentage points in each interval. It matched Clifton's figure of 20% in 2015 before dropping to 15% in the final year.",
    ],
  },
  {
    id: "courses",
    type: "Bar chart",
    name: "Lớp học buổi tối",
    prompt: "The chart compares enrolments in four evening courses at a college in 2015 and 2025.",
    vi: "So sánh số lượt đăng ký bốn khóa học buổi tối trong hai năm.",
    visual: {
      kind: "bars",
      title: "Evening course enrolments",
      labels: ["2015", "2025"],
      rows: [
        ["Art", 80, 60],
        ["Computing", 50, 120],
        ["English", 100, 110],
        ["Music", 40, 40],
      ],
    },
    plan: [
      "Xác định đơn vị là lượt đăng ký.",
      "Nêu môn đứng đầu mỗi năm và môn ít người học nhất.",
      "So sánh hai môn tăng.",
      "Đối chiếu hai môn còn lại và tổng số.",
    ],
    language: [
      "more than doubled · tăng hơn gấp đôi",
      "remained unchanged · giữ nguyên",
      "Dùng from … to … cho hai giá trị và by … cho lượng thay đổi.",
    ],
    sample: [
      "The bar chart gives the number of enrolments in art, computing, English and music courses held in the evening at a college in two years, 2015 and 2025.",
      "Overall, English was the most popular subject in the first year, but computing attracted the largest number of enrolments a decade later. Music had the fewest registrations in both years and was the only subject for which the figure remained unchanged.",
      "In 2015, English accounted for 100 enrolments, exactly twice as many as computing. By 2025, the number for computing had more than doubled to 120. The corresponding increase for English was considerably smaller, at just ten enrolments, leaving it in second place with 110.",
      "Art followed a different pattern, falling from 80 registrations to 60. This reduced the gap between art and music from 40 places to 20, since music recorded 40 enrolments in each year. Across the four courses, registrations rose from 270 to 330.",
    ],
  },
  {
    id: "budget",
    type: "Pie chart",
    name: "Ngân sách sinh viên",
    prompt:
      "The charts show how students at a university divided their monthly spending among five categories in 2010 and 2020.",
    vi: "Mô tả tỷ trọng của năm khoản chi trong ngân sách tháng của sinh viên.",
    visual: {
      kind: "pie",
      title: "Share of monthly spending (%)",
      labels: ["2010", "2020"],
      rows: [
        ["Rent", 35, 45],
        ["Food", 25, 20],
        ["Transport", 15, 10],
        ["Leisure", 15, 10],
        ["Other", 10, 15],
      ],
    },
    plan: [
      "Giới thiệu cơ cấu chi tiêu.",
      "Nêu khoản lớn nhất và hai khoản tăng tỷ trọng.",
      "Gộp tiền thuê nhà với thực phẩm để so sánh.",
      "Đối chiếu ba khoản còn lại, tránh suy luận số tiền tuyệt đối.",
    ],
    language: [
      "accounted for · chiếm",
      "combined share · tỷ trọng cộng gộp",
      "Dùng respectively để ghép hai số liệu với hai đối tượng theo đúng thứ tự.",
    ],
    sample: [
      "The two pie charts illustrate the distribution of monthly expenditure among university students in 2010 and 2020, with spending divided into five categories.",
      "Overall, rent took up the largest share of the student budget in both years, and its lead over food widened considerably. The only other category to gain a larger share of the budget was miscellaneous spending.",
      "In 2010, rent accounted for 35% of the total, while food represented a quarter. Ten years later, these figures stood at 45% and 20% respectively. Taken together, the two categories therefore made up 65% of expenditure in 2020, compared with 60% in the earlier year.",
      "Transport and leisure each represented 15% of monthly spending in 2010. Both proportions declined to 10% by 2020, reducing their combined share from three tenths to one fifth. Meanwhile, the proportion allocated to other expenses rose from 10% to 15%, placing it ahead of both leisure and transport in the second year.",
    ],
  },
  {
    id: "libraries",
    type: "Table",
    name: "Hoạt động thư viện",
    prompt:
      "The table provides information about four public libraries in 2024. Visits and loans are annual totals.",
    vi: "So sánh thời gian mở cửa mỗi tuần, lượt đến và lượt mượn cả năm của bốn thư viện.",
    visual: {
      kind: "table",
      title: "Public libraries · 2024",
      labels: ["Hours/week", "Visits", "Loans"],
      rows: [
        ["North", 60, 90000, 120000],
        ["South", 50, 75000, 90000],
        ["East", 45, 60000, 96000],
        ["West", 40, 50000, 60000],
      ],
    },
    plan: [
      "Nêu ba chỉ số và thời gian.",
      "Xác định hai cực và ngoại lệ về lượt mượn.",
      "Đối chiếu North với West.",
      "Chỉ ra sự đảo thứ tự của South và East.",
    ],
    language: [
      "ranked second · đứng thứ hai",
      "twice as many loans · số lượt mượn gấp đôi",
      "Phân biệt fewer + danh từ đếm được và less + danh từ không đếm được.",
    ],
    sample: [
      "The table compares four public libraries in terms of weekly opening hours and the total numbers of visits and loans they recorded during 2024.",
      "Overall, North ranked first on all three measures, while West recorded the lowest figures throughout. The order of the libraries by visitor numbers matched their ranking by opening hours, but the pattern for loans was slightly different.",
      "North was open for 60 hours a week, 20 hours longer than West. It received 90,000 visits over the year, compared with 50,000 at West. The difference was particularly marked for borrowing, with North registering 120,000 loans, twice as many as West.",
      "South opened for 50 hours per week and attracted 75,000 visits, placing it second on both measures. East, despite opening for five fewer hours a week and receiving 15,000 fewer visits, recorded 96,000 loans. This was 6,000 more than the figure for South and put East in second place for borrowing.",
    ],
  },
  {
    id: "paper",
    type: "Process",
    name: "Tái chế giấy",
    prompt: "The diagram illustrates how a factory turns used paper into new notebooks.",
    vi: "Mô tả quy trình biến giấy đã qua sử dụng thành sổ tay.",
    visual: {
      kind: "process",
      title: "Notebook production",
      steps: [
        "Collect used paper from schools",
        "Sort paper and remove metal clips",
        "Shred paper into strips",
        "Mix strips with water in a tank",
        "Filter ink from the pulp",
        "Press pulp between rollers",
        "Dry sheets with heated air",
        "Cut, stack and bind sheets into notebooks",
      ],
    },
    plan: [
      "Diễn đạt lại nguyên liệu và sản phẩm.",
      "Khái quát số công đoạn, điểm đầu và cuối.",
      "Gộp các bước chuẩn bị và tạo bột giấy.",
      "Mô tả hoàn thiện sản phẩm theo trình tự.",
    ],
    language: [
      "is fed through · được đưa qua",
      "once the ink has been removed · sau khi mực được loại bỏ",
      "Dùng bị động khi trọng tâm là vật liệu được xử lý.",
    ],
    sample: [
      "The diagram shows the sequence of operations used in a factory to manufacture new notebooks from paper previously used in schools.",
      "Overall, the process consists of eight main stages, beginning with the collection of waste paper and ending with the binding of individual sheets into notebooks. The paper is first converted into a wet mixture before being formed into sheets again.",
      "Initially, used paper is collected from schools and taken to the factory. The material is then sorted so that metal clips can be removed before the paper is shredded into narrow strips. These strips are transferred to a tank, where they are mixed with water to produce pulp.",
      "The next stage involves filtering the pulp to remove the ink. Once this has been done, the remaining mixture is fed through a pair of rollers which press it into sheets. Heated air is then used to dry the paper. Finally, the dry sheets are cut to size, arranged in stacks and bound together to form the finished notebooks.",
    ],
  },
  {
    id: "riverside",
    type: "Map",
    name: "Khu phố ven sông",
    prompt: "The plans show the layout of the Riverside district in 2005 and 2025. North is at the top.",
    vi: "So sánh bố cục khu Riverside trong hai năm. Phía trên là hướng bắc.",
    visual: {
      kind: "map",
      title: "Riverside · N ↑",
      maps: [
        ["2005", "Factory", "Warehouse", "Car park", "Houses", "School", "Field"],
        ["2025", "Flats", "Park", "Café", "Houses", "School", "Sports hall"],
      ],
    },
    plan: [
      "Giới thiệu hai sơ đồ.",
      "Nêu sự chuyển đổi chức năng chính.",
      "Đi từ tây sang đông ở phía bắc đường.",
      "Mô tả phía nam, bao gồm địa điểm giữ nguyên.",
    ],
    language: [
      "gave way to · nhường chỗ cho",
      "on the opposite side · ở phía đối diện",
      "Dùng was replaced by khi nêu công trình cũ trước công trình mới.",
    ],
    sample: [
      "The two plans illustrate the changes that took place in the Riverside district over the twenty years between 2005 and 2025.",
      "Overall, the northern half of the district lost its industrial buildings and acquired new housing and public amenities. The area south of Main Street experienced less change, and the road itself retained its original route from west to east.",
      "In 2005, a factory occupied the northwestern corner of the district, immediately south of the river. A warehouse stood to the east of the factory, with a car park at the eastern end of the street. By 2025, the factory had been replaced by a block of flats, while the warehouse had given way to a park. A café occupied the former car park.",
      "On the opposite side of Main Street, the houses in the west and the school in the centre remained in place. The only change shown on this side was in the southeast, where a sports hall replaced the field next to the school.",
    ],
  },
  {
    id: "museum",
    type: "Mixed charts",
    name: "Khách tham quan bảo tàng",
    prompt:
      "The chart shows annual museum visits in thousands. The table shows the share of visits by ticket type in the same years.",
    vi: "Kết hợp số lượt tham quan tính theo nghìn với tỷ trọng từng loại vé.",
    visual: {
      kind: "mixed",
      title: "Museum visits (thousands)",
      labels: ["2015", "2020", "2025"],
      values: [100, 120, 200],
      rows: [
        ["Adult", 60, 50, 45],
        ["Child", 30, 35, 35],
        ["Free", 10, 15, 20],
      ],
    },
    plan: [
      "Giới thiệu cả hai nguồn dữ liệu.",
      "Nêu tổng lượt tăng và tỷ lệ vé người lớn giảm.",
      "So sánh mức tăng giữa hai giai đoạn.",
      "Dùng tổng lượt và tỷ trọng để tính số lượng từng loại vé.",
    ],
    language: [
      "in absolute terms · xét về số lượng tuyệt đối",
      "despite a fall in · mặc dù có sự sụt giảm về",
      "Sau despite dùng danh từ hoặc V-ing. Sau although dùng mệnh đề.",
    ],
    sample: [
      "The bar chart presents the number of visits to a museum in three separate years, while the table breaks these visits down by ticket category.",
      "Overall, total attendance doubled over the period. Adult tickets accounted for the largest proportion of visits throughout, although their share fell as the proportions of child tickets and free entries increased.",
      "The museum recorded 100,000 visits in 2015 and 120,000 in 2020. The increase over the next five years was considerably larger, at 80,000 visits, bringing the total to 200,000 in 2025.",
      "Adult tickets represented 60% of visits initially, falling to 50% in 2020 and 45% in 2025. Despite this decline, the number of adult visits rose from 60,000 to 90,000 in absolute terms. The share of child tickets increased from 30% to 35% and then remained stable. Free admission accounted for just 10% of visits in 2015, but this figure rose by five percentage points in each subsequent interval to reach 20% in 2025.",
    ],
  },
];

const academicEssays = [
  {
    id: "phones",
    type: "Opinion",
    name: "Điện thoại trong lớp học",
    prompt:
      "Some people believe that schools should completely ban students from using mobile phones during lessons. To what extent do you agree or disagree?",
    vi: "Có ý kiến cho rằng trường học nên cấm hoàn toàn điện thoại trong giờ học. Bạn đồng ý đến mức nào?",
    plan: [
      "Nêu quan điểm ủng hộ hạn chế có ngoại lệ.",
      "Giải thích tác hại khi sử dụng tùy ý.",
      "Phân tích lợi ích khi giáo viên kiểm soát mục đích sử dụng.",
      "Chốt phạm vi áp dụng quy tắc.",
    ],
    language: [
      "interrupt a lesson · làm gián đoạn tiết học",
      "under supervision · dưới sự giám sát",
      "Dùng although để thừa nhận ý đối lập trước khi bảo vệ lập trường.",
    ],
    sample: [
      "A phone on a student's desk can be both a distraction and a useful learning tool. Although I support strict limits on personal use during lessons, I disagree with a complete ban because there are occasions when a teacher can put these devices to good use.",
      "Allowing students to check their phones whenever they wish can interrupt a lesson for the whole class. A message that takes only a few seconds to read may cause a pupil to miss an important instruction. When that pupil asks for the explanation to be repeated, everyone else has to wait. In a practical science lesson, for instance, several such interruptions could leave the class with too little time to finish an experiment. Keeping phones in bags during explanations would prevent many of these delays.",
      "There are, however, tasks for which a phone is particularly well suited. In a language class, students can record a short conversation, listen to it in pairs and identify words they find difficult to pronounce. This gives every student a chance to hear their own speech, even when the teacher has limited time to spend with each pair. Schools could provide a shared device for anyone without a suitable phone. Once the activity is over, all devices could be put away again.",
      "In my view, a clear rule that requires students to obtain permission before using a phone would be easier to justify than a blanket ban. It would protect the attention of the class while allowing teachers to choose the most effective tool for a particular activity.",
    ],
    paragraph:
      "Giải thích vì sao việc một học sinh đọc tin nhắn có thể làm chậm cả lớp. Dùng ví dụ trong giờ khoa học.",
    translation:
      "Nếu học sinh tùy ý xem điện thoại, tiết học của cả lớp có thể bị gián đoạn. Chỉ vài giây đọc tin cũng đủ khiến một em bỏ lỡ hướng dẫn quan trọng. Khi em đó nhờ giảng lại, cả lớp phải chờ. Chẳng hạn, trong giờ thực hành khoa học, vài lần gián đoạn như vậy có thể khiến cả lớp không đủ thời gian làm xong thí nghiệm. Cất điện thoại vào cặp khi nghe giảng sẽ hạn chế nhiều lần chậm trễ như vậy.",
    sentences: [
      [
        "Điện thoại có thể làm học sinh mất tập trung trong giờ học.",
        "Phones can distract students in class.",
        "Mobile phones can distract students during lessons.",
        "Mobile phones can divert students' attention away from the lesson.",
        "divert attention away from · khiến sự chú ý chuyển khỏi điều gì",
      ],
      [
        "Mặc dù điện thoại hữu ích, học sinh nên xin phép trước khi sử dụng.",
        "Phones are useful, but students should ask before using them.",
        "Although phones are useful, students should ask for permission before using them.",
        "Despite the benefits of mobile phones, students should obtain permission before using them.",
        "Despite + cụm danh từ, although + mệnh đề.",
      ],
    ],
  },
  {
    id: "training",
    type: "Discussion",
    name: "Đại học và nghề nghiệp",
    prompt:
      "Some people think universities should prepare students for specific jobs. Others believe they should provide a broad education. Discuss both views and give your own opinion.",
    vi: "Đại học nên đào tạo cho nghề cụ thể hay cung cấp nền tảng rộng? Bàn cả hai quan điểm và nêu ý kiến của bạn.",
    plan: [
      "Giới thiệu hai mục tiêu và quan điểm.",
      "Trình bày vì sao sinh viên cần trải nghiệm nghề nghiệp.",
      "Phân tích giá trị lâu dài của kiến thức rộng và đề xuất kết hợp.",
      "Kết luận về vai trò của mỗi hướng.",
    ],
    language: [
      "gain practical experience · tích lũy kinh nghiệm thực tế",
      "transferable skills · kỹ năng có thể áp dụng ở nhiều nghề",
      "Dùng while để đặt hai góc nhìn trong cùng một câu.",
    ],
    sample: [
      "Universities face competing demands from students who want a clear route into employment and those who value the opportunity to explore different fields. I believe that a broad education should form the basis of a degree, with opportunities to apply that knowledge in a workplace.",
      "There is a strong case for giving students direct experience of the jobs they hope to do. Employers often expect new recruits to use specialised equipment and follow established procedures from their first week. For example, a software student who has worked on a shared project during a placement will already know how to review a colleague's code and explain a technical decision. This experience can make the transition into a paid position less difficult and reduce the amount of training an employer needs to provide.",
      "However, a degree designed around the requirements of a single job can quickly lose its value when those requirements change. A particular programming language may fall out of use, whereas the ability to analyse a problem and communicate a solution remains valuable in many careers. Studying subjects outside a narrow specialism can also improve professional judgement. A developer who has studied psychology, for instance, may be better equipped to design an application that older users find easy to navigate.",
      "I would therefore favour a curriculum in which students study fundamental principles and a selection of related subjects before completing a supervised placement. This combination would give graduates a practical starting point for their first job and the intellectual flexibility to move into different roles later in their careers.",
    ],
    paragraph:
      "Viết một đoạn bảo vệ đào tạo nghề tại đại học. Minh họa bằng kỳ thực tập của sinh viên phần mềm.",
    translation:
      "Có lý do thuyết phục để sinh viên trải nghiệm công việc mà họ mong muốn. Nhà tuyển dụng thường kỳ vọng người mới biết dùng thiết bị chuyên dụng và làm theo quy trình ngay từ tuần đầu. Chẳng hạn, sinh viên phần mềm từng tham gia dự án chung trong kỳ thực tập sẽ biết cách rà soát mã của đồng nghiệp và giải thích quyết định kỹ thuật. Kinh nghiệm này giúp chuyển sang việc làm có lương dễ hơn và giảm khối lượng đào tạo cho doanh nghiệp.",
    sentences: [
      [
        "Kỳ thực tập giúp sinh viên tích lũy kinh nghiệm thực tế.",
        "Students get experience during internships.",
        "Internships help students gain practical experience.",
        "Internships give students the opportunity to gain practical experience in their chosen field.",
        "give someone the opportunity to + động từ",
      ],
      [
        "Kỹ năng giải quyết vấn đề vẫn hữu ích ngay cả khi công nghệ thay đổi.",
        "Technology changes, but problem-solving skills are still useful.",
        "Problem-solving skills remain useful even when technology changes.",
        "Even as technology evolves, the ability to solve problems remains valuable.",
        "Chủ ngữ the ability là số ít nên dùng remains.",
      ],
    ],
  },
  {
    id: "remote",
    type: "Advantages & disadvantages",
    name: "Làm việc từ xa",
    prompt:
      "An increasing number of companies allow employees to work from home several days a week. Do the advantages of this development outweigh the disadvantages?",
    vi: "Ngày càng nhiều công ty cho nhân viên làm tại nhà vài ngày mỗi tuần. Lợi ích có lớn hơn bất lợi không?",
    plan: [
      "Nêu bên có sức nặng hơn.",
      "Phân tích chi phí đi lại và thời gian tiết kiệm được.",
      "Xem xét hạn chế với người mới và cách giảm tác động.",
      "Cân nhắc tần suất và mức độ ảnh hưởng để kết luận.",
    ],
    language: [
      "commuting time · thời gian đi lại giữa nhà và nơi làm việc",
      "informal guidance · hướng dẫn không chính thức",
      "Dùng if + hiện tại đơn để nêu điều kiện cho một chính sách có hiệu quả.",
    ],
    sample: [
      "Many businesses now divide the working week between the office and the employee's home. In my view, the regular savings in time and money that this arrangement offers outweigh the potential loss of contact with colleagues, provided that teams spend some of their working days together.",
      "The most immediate benefit of working from home is that employees can avoid travelling during the busiest hours of the day. Someone who normally spends an hour travelling each way would recover six hours a week by working remotely on three days. A parent could use that time to collect a child from school or prepare meals at home. The same worker would also spend less on fuel or public transport, a saving that could make a noticeable difference to a household on a modest income.",
      "The principal disadvantage is that less experienced employees may struggle to obtain informal guidance. In an office, a new recruit can often resolve a minor problem by asking the person at the next desk. At home, the same person may hesitate to arrange a call for a question that seems trivial. This difficulty can be reduced if teams agree on common office days for training and set aside a short period each morning for questions when working remotely.",
      "On balance, the benefits arise every week for employees who would otherwise face long journeys, while the main disadvantage can be addressed through careful scheduling. I therefore consider a flexible arrangement with regular opportunities for personal contact preferable to requiring staff to attend the office every day.",
    ],
    paragraph: "Giải thích lợi ích của làm việc tại nhà bằng ví dụ có số giờ đi lại và chi phí cụ thể.",
    translation:
      "Lợi ích rõ nhất của làm việc tại nhà là tránh đi lại giờ cao điểm. Người mất một tiếng mỗi chiều sẽ lấy lại sáu tiếng mỗi tuần nếu làm từ xa ba ngày. Phụ huynh có thể dùng thời gian đó đón con hoặc chuẩn bị bữa ăn. Họ còn giảm chi phí nhiên liệu hoặc phương tiện công cộng, khoản tiết kiệm đáng kể với gia đình thu nhập vừa phải.",
    sentences: [
      [
        "Làm việc ở nhà giúp nhân viên tiết kiệm thời gian đi lại.",
        "Workers save travel time when they work at home.",
        "Working from home reduces the time employees spend commuting.",
        "Working remotely allows employees to reclaim time they would otherwise spend commuting.",
        "would otherwise spend · nếu không thì sẽ phải dành",
      ],
      [
        "Nhân viên mới có thể thấy khó xin lời khuyên khi làm từ xa.",
        "It can be hard for new staff to ask for advice at home.",
        "New employees may find it difficult to ask for advice when working remotely.",
        "New recruits working remotely may struggle to seek guidance from colleagues.",
        "struggle to + động từ · gặp khó khăn khi làm gì",
      ],
    ],
  },
  {
    id: "waste",
    type: "Problem & solution",
    name: "Lãng phí thực phẩm",
    prompt:
      "Households in many cities throw away large amounts of food. What problems does this cause, and what measures could reduce household food waste?",
    vi: "Lãng phí thực phẩm ở hộ gia đình gây ra những vấn đề gì? Biện pháp nào có thể giảm lượng thực phẩm bỏ đi?",
    plan: [
      "Giới thiệu vấn đề và hướng xử lý.",
      "Nêu tác động tài chính và môi trường.",
      "Ghép giải pháp lập kế hoạch và thay đổi cách bán với nguyên nhân cụ thể.",
      "Tóm tắt trách nhiệm của hộ gia đình và nhà bán lẻ.",
    ],
    language: [
      "household expenditure · chi tiêu hộ gia đình",
      "perishable goods · hàng dễ hỏng",
      "Dùng mệnh đề quan hệ với that để xác định loại sản phẩm đang đề cập.",
    ],
    sample: [
      "Food that is bought for the home and then discarded represents a substantial loss for both families and the wider community. Two important consequences are unnecessary household expenditure and pressure on public waste services. Better planning at home and changes in the way shops sell fresh produce could help address both problems.",
      "When families regularly buy more food than they can eat, they have less money available for other needs. A household that throws away a few vegetables each week may hardly notice the cost on any single occasion, but over a year the loss can be considerable. Discarded food also has to be collected and processed. In a densely populated city, even a small amount of waste from each flat can add up to several truckloads that local authorities must pay to transport.",
      "One practical measure is for households to check what they already have before planning meals for the coming week. Several dishes can then be chosen that use the same fresh ingredients, making it easier to finish a whole packet. Retailers could support this approach by offering loose fruit and vegetables at the same price per kilogram as larger packs. People who live alone would then be able to buy exactly what they need without paying a premium for a smaller quantity.",
      "Reducing the amount of surplus food entering the home would lower grocery bills and ease the burden on municipal services. A combination of careful meal planning and more flexible purchasing options would make this possible for households of different sizes.",
    ],
    paragraph:
      "Phân tích hai hệ quả của việc mua quá nhiều thực phẩm, từ chi tiêu của một gia đình đến chi phí của thành phố.",
    translation:
      "Gia đình thường xuyên mua nhiều hơn mức có thể ăn sẽ còn ít tiền hơn cho nhu cầu khác. Bỏ vài loại rau mỗi tuần có thể ít tốn kém ở từng lần, nhưng tính cả năm thì con số đáng kể. Thực phẩm bỏ đi còn cần được thu gom và xử lý. Ở thành phố đông dân, một ít rác từ mỗi căn hộ có thể cộng lại thành nhiều xe tải mà chính quyền địa phương phải trả phí vận chuyển.",
    sentences: [
      [
        "Nhiều gia đình mua nhiều thức ăn hơn mức họ cần.",
        "Many families buy too much food.",
        "Many households buy more food than they need.",
        "Many households purchase more food than they can reasonably consume.",
        "more + danh từ + than · so sánh lượng",
      ],
      [
        "Nếu cửa hàng bán rau rời, khách có thể mua đúng lượng cần dùng.",
        "Shops can sell loose vegetables so people can buy what they need.",
        "If shops sell vegetables individually, customers can buy just what they need.",
        "Selling vegetables loose would enable shoppers to purchase only the quantity they require.",
        "enable + tân ngữ + to + động từ",
      ],
    ],
  },
  {
    id: "tourism",
    type: "Two-part question",
    name: "Du lịch ngoài đô thị",
    prompt:
      "More visitors are choosing to spend holidays in small villages. Why might tourists prefer these places? How can local communities protect their way of life as visitor numbers grow?",
    vi: "Vì sao khách thích nghỉ ở làng nhỏ? Người dân có thể giữ gìn nếp sống khi lượng khách tăng bằng cách nào?",
    plan: [
      "Trả lời ngắn cả hai câu hỏi.",
      "Giải thích nhu cầu đổi nhịp sống và giao lưu.",
      "Đề xuất quy tắc tiếp cận và giới hạn quy mô đoàn.",
      "Liên hệ giải pháp với trải nghiệm du khách tìm kiếm.",
    ],
    language: [
      "a change of pace · thay đổi nhịp sống",
      "residential streets · đường trong khu dân cư",
      "Dùng where để bổ sung thông tin về địa điểm.",
    ],
    sample: [
      "Small villages appeal to travellers who want a change of pace and a closer connection with the places they visit. As these destinations become more popular, residents can protect their daily routines by deciding where visitors are welcome and how many people can take part in local activities at once.",
      "One reason for choosing a village is the opportunity to experience a different rhythm of life. People who spend their working days in crowded cities may find a quiet walk through farmland more appealing than a tour of another busy shopping district. A small community can also make it easier to meet local people. For example, visitors staying with a family that grows tea might spend a morning picking leaves and learning how the crop is prepared for sale. Such personal contact can be difficult to arrange on a large organised tour.",
      "To preserve these attractions, residents could agree on routes that lead visitors to public spaces while keeping large groups away from narrow residential streets. Local guides could explain these arrangements before a walk begins. A booking system would also allow families who offer activities to decide how often they receive guests. A farmer could accept visitors on quiet mornings and close the farm to tours during the busiest weeks of the harvest.",
      "In short, the chance to slow down and meet residents explains much of the appeal of village holidays. Giving the community control over access and group sizes would help maintain the conditions that attracted visitors in the first place.",
    ],
    paragraph:
      "Giải thích vì sao khách đô thị thích du lịch làng quê. Dùng một ví dụ về trải nghiệm cùng gia đình trồng chè.",
    translation:
      "Một lý do chọn làng quê là cơ hội trải nghiệm nhịp sống khác. Người làm việc ở thành phố đông đúc có thể thích dạo qua đồng hơn tham quan một khu mua sắm nhộn nhịp khác. Cộng đồng nhỏ cũng giúp họ dễ gặp người địa phương. Chẳng hạn, khách ở cùng gia đình trồng chè có thể dành một buổi sáng hái lá và tìm hiểu cách chế biến để đem bán. Những tiếp xúc cá nhân như vậy khó sắp xếp trong chuyến tham quan đông người.",
    sentences: [
      [
        "Nhiều du khách thích những ngôi làng yên tĩnh hơn các thành phố đông đúc.",
        "Many tourists like quiet villages more than busy cities.",
        "Many tourists prefer quiet villages to crowded cities.",
        "For many travellers, a peaceful village is more appealing than a crowded city.",
        "prefer A to B · thích A hơn B",
      ],
      [
        "Người dân có thể giới hạn số khách tham quan trang trại mỗi ngày.",
        "Local people can limit daily visits to farms.",
        "Residents can limit the number of visitors to each farm per day.",
        "Residents can set a daily limit on the number of tourists who visit each farm.",
        "the number of + danh từ số nhiều · số lượng",
      ],
    ],
  },
];

// Each pair leads into the third version in the model answer.
const writingRevisions = {
  commute: [
    "Cycling increased in two towns and fell in one.",
    "The share of people cycling to work rose in Ashton and Clifton but fell in Bayton.",
    "Thêm thông tin nơi dẫn đầu thay đổi để tổng quan thể hiện cả xu hướng và thứ hạng.",
  ],
  courses: [
    "Computing became more popular. Music stayed the same.",
    "Computing replaced English as the most popular evening course, while music enrolments stayed constant.",
    "Nêu rõ vị trí thấp nhất và sự ổn định của Music qua cả hai năm.",
  ],
  budget: [
    "Students spent the biggest share of their money on rent.",
    "Rent remained the largest expense, and its share grew over the decade.",
    "Đối chiếu tiền thuê với thực phẩm và chỉ ra khoản còn lại cũng tăng tỷ trọng.",
  ],
  libraries: [
    "North had the highest figures and West the lowest.",
    "North led on all three measures, while West ranked last in each category.",
    "Thêm điểm ngoại lệ trong thứ tự xếp hạng của South và East.",
  ],
  paper: [
    "The factory makes notebooks from old paper.",
    "There are eight stages, from collecting paper to binding notebooks.",
    "Khái quát thêm sự chuyển đổi từ giấy sang bột rồi trở lại dạng tờ.",
  ],
  riverside: [
    "There were more homes in the north. The south changed less.",
    "New housing and public facilities replaced industrial buildings in the north, while most of the south stayed the same.",
    "Dùng Main Street làm mốc phân chia hai khu vực và nêu tuyến đường giữ nguyên.",
  ],
  museum: [
    "Visits doubled. Adult tickets became a smaller share of the total.",
    "Total visits doubled, although the proportion of adult tickets declined.",
    "Kết nối cả hai hình bằng cách nêu nhóm chiếm tỷ trọng cao nhất và sự dịch chuyển giữa các nhóm.",
  ],
  phones: [
    "I think phones can be useful, so schools should not ban them completely.",
    "Schools should restrict personal phone use in lessons but allow teachers to use phones for learning.",
    "Xác định chính xác mức độ phản đối. Nhượng bộ một phần rồi nêu lý do ngoại lệ.",
  ],
  training: [
    "Some people want job training and others want a broad education. I think students need both.",
    "Universities should offer a broad education and give students a chance to practise job skills.",
    "Nêu cả hai phía và xác định vai trò của từng phía trong chương trình học.",
  ],
  remote: [
    "Working at home saves time. I think this benefit is more important than the problems.",
    "I believe the time and money saved by remote work outweigh the disadvantages of seeing colleagues less often.",
    "Đặt điều kiện cho kết luận để chuẩn bị cho lập luận về những ngày làm tại văn phòng.",
  ],
  waste: [
    "Food waste costs families and cities money. Better shopping habits could help.",
    "Wasting food increases household costs and puts pressure on waste services. Families and shops can help reduce it.",
    "Gọi tên hai hậu quả cụ thể và chỉ ra cách giải quyết ở cả phía gia đình lẫn cửa hàng.",
  ],
  tourism: [
    "People visit villages for peace and quiet. Residents can limit visitor numbers.",
    "Tourists enjoy the slower pace of village life, and communities can protect their routines by managing access.",
    "Viết đủ hai vế của đề, phân biệt quyền tiếp cận địa điểm với quy mô của nhóm khách.",
  ],
};
