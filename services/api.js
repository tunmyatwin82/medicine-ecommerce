// Mock data for products
export const mockProducts = [
  {
    id: 1,
    name: "Paracetamol 500mg",
    description: "Pain reliever and fever reducer. Effective for headaches, muscle aches, and reducing fever.",
    price: 1500,
    image: "https://via.placeholder.com/300x200/007bff/ffffff?text=Paracetamol",
    category: "pain-relief",
    stock: 50,
    requiresPrescription: false,
    manufacturer: "ABC Pharmaceuticals",
    dosage: "1-2 tablets every 4-6 hours"
  },
  {
    id: 2,
    name: "Vitamin C 1000mg",
    description: "Immune system support supplement. Helps in collagen production and antioxidant protection.",
    price: 3000,
    image: "https://via.placeholder.com/300x200/28a745/ffffff?text=Vitamin+C",
    category: "vitamins",
    stock: 30,
    requiresPrescription: false,
    manufacturer: "Health Plus",
    dosage: "1 tablet daily with food"
  },
  {
    id: 3,
    name: "Amoxicillin 250mg",
    description: "Antibiotic for bacterial infections. Used for respiratory infections, ear infections, and more.",
    price: 4500,
    image: "https://via.placeholder.com/300x200/dc3545/ffffff?text=Amoxicillin",
    category: "antibiotics",
    stock: 20,
    requiresPrescription: true,
    manufacturer: "MediCare Labs",
    dosage: "As prescribed by doctor"
  },
  {
    id: 4,
    name: "Ibuprofen 400mg",
    description: "Anti-inflammatory medication for pain and inflammation relief.",
    price: 2000,
    image: "https://via.placeholder.com/300x200/ffc107/000000?text=Ibuprofen",
    category: "pain-relief",
    stock: 35,
    requiresPrescription: false,
    manufacturer: "Pain Relief Inc.",
    dosage: "1 tablet every 6-8 hours with food"
  },
  {
    id: 5,
    name: "Vitamin D3 1000IU",
    description: "Essential vitamin for bone health and immune function.",
    price: 2500,
    image: "https://via.placeholder.com/300x200/17a2b8/ffffff?text=Vitamin+D3",
    category: "vitamins",
    stock: 40,
    requiresPrescription: false,
    manufacturer: "Sunshine Supplements",
    dosage: "1 capsule daily with meal"
  },
  {
    id: 6,
    name: "Cetirizine 10mg",
    description: "Antihistamine for allergy relief. Effective for hay fever and urticaria.",
    price: 1800,
    image: "https://via.placeholder.com/300x200/6f42c1/ffffff?text=Cetirizine",
    category: "allergy",
    stock: 25,
    requiresPrescription: false,
    manufacturer: "Allergy Free Corp",
    dosage: "1 tablet daily"
  }
];

// API service functions
export const apiService = {
  async getProducts() {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          data: mockProducts
        });
      }, 500);
    });
  },

  async getProduct(id) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const product = mockProducts.find(p => p.id === parseInt(id));
        resolve({
          success: !!product,
          data: product
        });
      }, 300);
    });
  }
};