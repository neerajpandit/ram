export const dashboardDemoData = {
  member: {
    _id: 'member-demo-001',
    name: 'Rahul Kumar',
    membershipId: 'RAM-UP-LKO-0001',
    avatar: '',
    phoneNumber: '9876543210',
    email: 'rahul@example.com',
    fatherOrHusbandName: 'Rajesh Kumar',
    age: 28,
    address: 'Gomti Nagar, Lucknow',
    pinCode: '226010',

    // Both string and populated object formats are supported.
    district: {
      _id: 'district-001',
      name: 'Lucknow',
    },
    state: {
      _id: 'state-001',
      name: 'Uttar Pradesh',
    },
    prakoshth: {
      _id: 'prakoshth-001',
      name: 'General Member',
    },

    joinedDate: '2026-01-15',
    status: 'approved',
  },

  leadership: {
    districtPresident: {
      id: 'leader-001',
      name: 'Amit Sharma',
      designation: 'Jila Adhyaksh',
      phoneNumber: '9876543211',
      email: 'district@example.com',
      avatar: '',
      district: { _id: 'district-001', name: 'Lucknow' },
      state: { _id: 'state-001', name: 'Uttar Pradesh' },
      status: 'active',
    },

    mahilaMorcha: {
      id: 'leader-002',
      name: 'Priya Verma',
      designation: 'Mahila Morcha Jila Adhyaksh',
      phoneNumber: '9876543212',
      email: 'mahila@example.com',
      avatar: '',
      district: { _id: 'district-001', name: 'Lucknow' },
      state: { _id: 'state-001', name: 'Uttar Pradesh' },
      status: 'active',
    },

    yuvaMorcha: {
      id: 'leader-003',
      name: 'Vikas Singh',
      designation: 'Yuva Morcha Jila Adhyaksh',
      phoneNumber: '9876543213',
      email: 'yuva@example.com',
      avatar: '',
      district: { _id: 'district-001', name: 'Lucknow' },
      state: { _id: 'state-001', name: 'Uttar Pradesh' },
      status: 'active',
    },
  },
};
