export const wasteMap = {

  plastic: {
    category: 'Vô cơ',
    recyclable: true,
    binColor: 'yellow',
    instruction: 'Bỏ vào thùng tái chế nhựa'
  },

  glass: {
    category: 'Vô cơ',
    recyclable: true,
    binColor: 'green',
    instruction: 'Bỏ vào thùng thủy tinh'
  },

  metal: {
    category: 'Vô cơ',
    recyclable: true,
    binColor: 'gray',
    instruction: 'Bỏ vào thùng kim loại'
  },

  food: {
    category: 'Hữu cơ',
    recyclable: false,
    binColor: 'brown',
    instruction: 'Bỏ vào thùng rác hữu cơ'
  },

  paper: {
    category: 'Hữu cơ',
    recyclable: true,
    binColor: 'blue',
    instruction: 'Bỏ vào thùng giấy tái chế'
  },

  battery: {
    category: 'Nguy hại',
    recyclable: false,
    binColor: 'red',
    instruction: 'Đưa tới điểm xử lý pin'
  }
};