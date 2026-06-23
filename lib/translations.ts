export type Language = "en" | "es" | "ko" | "vi" | "zh"

export const languages = {
  en: "English",
  es: "Español",
  ko: "한국어",
  vi: "Tiếng Việt",
  zh: "简体中文",
}

export const translations = {
  en: {
    // Navigation
    home: "Home",
    postAd: "Post Ad",
    dashboard: "Dashboard",
    admin: "Admin",
    wallet: "Wallet",
    login: "Login",
    signup: "Sign Up",
    logout: "Logout",
    profile: "Profile",

    // Post Ad Page
    postAdTitle: "Post Your Ad",
    postAdInstructions:
      "Create your classified ad by filling out the form below. All fields marked with * are required.",
    adDetailsSection: "Ad Details",
    titleLabel: "Title",
    titlePlaceholder: "Enter a descriptive title for your ad",
    descriptionLabel: "Description",
    descriptionPlaceholder: "Describe your item or service in detail",
    categoryLabel: "Category",
    categoryPlaceholder: "Select a category",
    priceLabel: "Price",
    pricePlaceholder: "Enter price",

    locationSection: "Location Information",
    stateLabel: "State",
    statePlaceholder: "Select state",
    cityLabel: "City",
    cityPlaceholder: "Enter city",
    addressLabel: "Address",
    addressPlaceholder: "Enter address (optional)",

    contactSection: "Contact Information",
    contactNameLabel: "Contact Name",
    contactNamePlaceholder: "Your name",
    contactEmailLabel: "Contact Email",
    contactEmailPlaceholder: "your@email.com",
    contactPhoneLabel: "Contact Phone",
    contactPhonePlaceholder: "Your phone number",

    posterInfoSection: "Poster Information",
    posterAgeLabel: "Your Age",
    posterAgePlaceholder: "Enter your age (optional)",

    imagesSection: "Images",
    imagesLabel: "Upload Images",
    imagesInstructions: "Upload up to 5 images for your ad. The first image will be the main image.",
    uploadImages: "Upload Images",

    adTypeSection: "Ad Type",
    regularAd: "Regular Ad",
    sponsoredAd: "Sponsored Ad (Featured)",
    sponsoredAdDescription: "Sponsored ads appear at the top of listings with your avatar",

    promoCodeSection: "Promo Code",
    promoCodeLabel: "Promo Code",
    promoCodePlaceholder: "Enter promo code (optional)",
    applyPromoCode: "Apply",

    paymentSection: "Payment",
    selectCrypto: "Select Cryptocurrency",
    totalAmount: "Total Amount",

    submitAd: "Submit Ad",
    submitting: "Submitting...",

    // Common
    required: "Required",
    optional: "Optional",
    cancel: "Cancel",
    save: "Save",
    delete: "Delete",
    edit: "Edit",
    view: "View",
    search: "Search",
    filter: "Filter",
    loading: "Loading...",
  },
  es: {
    // Navigation
    home: "Inicio",
    postAd: "Publicar Anuncio",
    dashboard: "Panel",
    admin: "Administrador",
    wallet: "Billetera",
    login: "Iniciar Sesión",
    signup: "Registrarse",
    logout: "Cerrar Sesión",
    profile: "Perfil",

    // Post Ad Page
    postAdTitle: "Publicar Tu Anuncio",
    postAdInstructions:
      "Crea tu anuncio clasificado completando el formulario a continuación. Todos los campos marcados con * son obligatorios.",
    adDetailsSection: "Detalles del Anuncio",
    titleLabel: "Título",
    titlePlaceholder: "Ingresa un título descriptivo para tu anuncio",
    descriptionLabel: "Descripción",
    descriptionPlaceholder: "Describe tu artículo o servicio en detalle",
    categoryLabel: "Categoría",
    categoryPlaceholder: "Selecciona una categoría",
    priceLabel: "Precio",
    pricePlaceholder: "Ingresa el precio",

    locationSection: "Información de Ubicación",
    stateLabel: "Estado",
    statePlaceholder: "Selecciona el estado",
    cityLabel: "Ciudad",
    cityPlaceholder: "Ingresa la ciudad",
    addressLabel: "Dirección",
    addressPlaceholder: "Ingresa la dirección (opcional)",

    contactSection: "Información de Contacto",
    contactNameLabel: "Nombre de Contacto",
    contactNamePlaceholder: "Tu nombre",
    contactEmailLabel: "Correo de Contacto",
    contactEmailPlaceholder: "tu@correo.com",
    contactPhoneLabel: "Teléfono de Contacto",
    contactPhonePlaceholder: "Tu número de teléfono",

    posterInfoSection: "Información del Anunciante",
    posterAgeLabel: "Tu Edad",
    posterAgePlaceholder: "Ingresa tu edad (opcional)",

    imagesSection: "Imágenes",
    imagesLabel: "Subir Imágenes",
    imagesInstructions: "Sube hasta 5 imágenes para tu anuncio. La primera imagen será la imagen principal.",
    uploadImages: "Subir Imágenes",

    adTypeSection: "Tipo de Anuncio",
    regularAd: "Anuncio Regular",
    sponsoredAd: "Anuncio Patrocinado (Destacado)",
    sponsoredAdDescription: "Los anuncios patrocinados aparecen en la parte superior con tu avatar",

    promoCodeSection: "Código Promocional",
    promoCodeLabel: "Código Promocional",
    promoCodePlaceholder: "Ingresa código promocional (opcional)",
    applyPromoCode: "Aplicar",

    paymentSection: "Pago",
    selectCrypto: "Seleccionar Criptomoneda",
    totalAmount: "Monto Total",

    submitAd: "Enviar Anuncio",
    submitting: "Enviando...",

    // Common
    required: "Obligatorio",
    optional: "Opcional",
    cancel: "Cancelar",
    save: "Guardar",
    delete: "Eliminar",
    edit: "Editar",
    view: "Ver",
    search: "Buscar",
    filter: "Filtrar",
    loading: "Cargando...",
  },
  ko: {
    // Navigation
    home: "홈",
    postAd: "광고 게시",
    dashboard: "대시보드",
    admin: "관리자",
    wallet: "지갑",
    login: "로그인",
    signup: "회원가입",
    logout: "로그아웃",
    profile: "프로필",

    // Post Ad Page
    postAdTitle: "광고 게시하기",
    postAdInstructions: "아래 양식을 작성하여 분류 광고를 만드세요. *로 표시된 모든 필드는 필수입니다.",
    adDetailsSection: "광고 세부정보",
    titleLabel: "제목",
    titlePlaceholder: "광고에 대한 설명적인 제목을 입력하세요",
    descriptionLabel: "설명",
    descriptionPlaceholder: "항목 또는 서비스를 자세히 설명하세요",
    categoryLabel: "카테고리",
    categoryPlaceholder: "카테고리 선택",
    priceLabel: "가격",
    pricePlaceholder: "가격 입력",

    locationSection: "위치 정보",
    stateLabel: "주",
    statePlaceholder: "주 선택",
    cityLabel: "도시",
    cityPlaceholder: "도시 입력",
    addressLabel: "주소",
    addressPlaceholder: "주소 입력 (선택사항)",

    contactSection: "연락처 정보",
    contactNameLabel: "연락처 이름",
    contactNamePlaceholder: "귀하의 이름",
    contactEmailLabel: "연락처 이메일",
    contactEmailPlaceholder: "your@email.com",
    contactPhoneLabel: "연락처 전화번호",
    contactPhonePlaceholder: "귀하의 전화번호",

    posterInfoSection: "게시자 정보",
    posterAgeLabel: "귀하의 나이",
    posterAgePlaceholder: "나이 입력 (선택사항)",

    imagesSection: "이미지",
    imagesLabel: "이미지 업로드",
    imagesInstructions: "광고에 최대 5개의 이미지를 업로드하세요. 첫 번째 이미지가 메인 이미지가 됩니다.",
    uploadImages: "이미지 업로드",

    adTypeSection: "광고 유형",
    regularAd: "일반 광고",
    sponsoredAd: "스폰서 광고 (추천)",
    sponsoredAdDescription: "스폰서 광고는 아바타와 함께 목록 상단에 표시됩니다",

    promoCodeSection: "프로모션 코드",
    promoCodeLabel: "프로모션 코드",
    promoCodePlaceholder: "프로모션 코드 입력 (선택사항)",
    applyPromoCode: "적용",

    paymentSection: "결제",
    selectCrypto: "암호화폐 선택",
    totalAmount: "총액",

    submitAd: "광고 제출",
    submitting: "제출 중...",

    // Common
    required: "필수",
    optional: "선택사항",
    cancel: "취소",
    save: "저장",
    delete: "삭제",
    edit: "편집",
    view: "보기",
    search: "검색",
    filter: "필터",
    loading: "로딩 중...",
  },
  vi: {
    // Navigation
    home: "Trang Chủ",
    postAd: "Đăng Tin",
    dashboard: "Bảng Điều Khiển",
    admin: "Quản Trị",
    wallet: "Ví",
    login: "Đăng Nhập",
    signup: "Đăng Ký",
    logout: "Đăng Xuất",
    profile: "Hồ Sơ",

    // Post Ad Page
    postAdTitle: "Đăng Tin Của Bạn",
    postAdInstructions:
      "Tạo tin rao vặt của bạn bằng cách điền vào biểu mẫu bên dưới. Tất cả các trường được đánh dấu * là bắt buộc.",
    adDetailsSection: "Chi Tiết Tin Đăng",
    titleLabel: "Tiêu Đề",
    titlePlaceholder: "Nhập tiêu đề mô tả cho tin đăng của bạn",
    descriptionLabel: "Mô Tả",
    descriptionPlaceholder: "Mô tả chi tiết về mặt hàng hoặc dịch vụ của bạn",
    categoryLabel: "Danh Mục",
    categoryPlaceholder: "Chọn danh mục",
    priceLabel: "Giá",
    pricePlaceholder: "Nhập giá",

    locationSection: "Thông Tin Vị Trí",
    stateLabel: "Bang",
    statePlaceholder: "Chọn bang",
    cityLabel: "Thành Phố",
    cityPlaceholder: "Nhập thành phố",
    addressLabel: "Địa Chỉ",
    addressPlaceholder: "Nhập địa chỉ (tùy chọn)",

    contactSection: "Thông Tin Liên Hệ",
    contactNameLabel: "Tên Liên Hệ",
    contactNamePlaceholder: "Tên của bạn",
    contactEmailLabel: "Email Liên Hệ",
    contactEmailPlaceholder: "email@cua-ban.com",
    contactPhoneLabel: "Số Điện Thoại Liên Hệ",
    contactPhonePlaceholder: "Số điện thoại của bạn",

    posterInfoSection: "Thông Tin Người Đăng",
    posterAgeLabel: "Tuổi Của Bạn",
    posterAgePlaceholder: "Nhập tuổi của bạn (tùy chọn)",

    imagesSection: "Hình Ảnh",
    imagesLabel: "Tải Lên Hình Ảnh",
    imagesInstructions: "Tải lên tối đa 5 hình ảnh cho tin đăng của bạn. Hình ảnh đầu tiên sẽ là hình ảnh chính.",
    uploadImages: "Tải Lên Hình Ảnh",

    adTypeSection: "Loại Tin Đăng",
    regularAd: "Tin Đăng Thường",
    sponsoredAd: "Tin Đăng Tài Trợ (Nổi Bật)",
    sponsoredAdDescription: "Tin đăng tài trợ xuất hiện ở đầu danh sách với avatar của bạn",

    promoCodeSection: "Mã Khuyến Mãi",
    promoCodeLabel: "Mã Khuyến Mãi",
    promoCodePlaceholder: "Nhập mã khuyến mãi (tùy chọn)",
    applyPromoCode: "Áp Dụng",

    paymentSection: "Thanh Toán",
    selectCrypto: "Chọn Tiền Điện Tử",
    totalAmount: "Tổng Số Tiền",

    submitAd: "Gửi Tin Đăng",
    submitting: "Đang Gửi...",

    // Common
    required: "Bắt Buộc",
    optional: "Tùy Chọn",
    cancel: "Hủy",
    save: "Lưu",
    delete: "Xóa",
    edit: "Chỉnh Sửa",
    view: "Xem",
    search: "Tìm Kiếm",
    filter: "Lọc",
    loading: "Đang Tải...",
  },
  zh: {
    // Navigation
    home: "首页",
    postAd: "发布广告",
    dashboard: "仪表板",
    admin: "管理员",
    wallet: "钱包",
    login: "登录",
    signup: "注册",
    logout: "退出",
    profile: "个人资料",

    // Post Ad Page
    postAdTitle: "发布您的广告",
    postAdInstructions: "通过填写下面的表格创建您的分类广告。所有标有*的字段都是必填的。",
    adDetailsSection: "广告详情",
    titleLabel: "标题",
    titlePlaceholder: "为您的广告输入描述性标题",
    descriptionLabel: "描述",
    descriptionPlaceholder: "详细描述您的物品或服务",
    categoryLabel: "类别",
    categoryPlaceholder: "选择类别",
    priceLabel: "价格",
    pricePlaceholder: "输入价格",

    locationSection: "位置信息",
    stateLabel: "州",
    statePlaceholder: "选择州",
    cityLabel: "城市",
    cityPlaceholder: "输入城市",
    addressLabel: "地址",
    addressPlaceholder: "输入地址（可选）",

    contactSection: "联系信息",
    contactNameLabel: "联系人姓名",
    contactNamePlaceholder: "您的姓名",
    contactEmailLabel: "联系邮箱",
    contactEmailPlaceholder: "your@email.com",
    contactPhoneLabel: "联系电话",
    contactPhonePlaceholder: "您的电话号码",

    posterInfoSection: "发布者信息",
    posterAgeLabel: "您的年龄",
    posterAgePlaceholder: "输入您的年龄（可选）",

    imagesSection: "图片",
    imagesLabel: "上传图片",
    imagesInstructions: "为您的广告上传最多5张图片。第一张图片将是主图片。",
    uploadImages: "上传图片",

    adTypeSection: "广告类型",
    regularAd: "普通广告",
    sponsoredAd: "赞助广告（精选）",
    sponsoredAdDescription: "赞助广告会显示在列表顶部并带有您的头像",

    promoCodeSection: "促销代码",
    promoCodeLabel: "促销代码",
    promoCodePlaceholder: "输入促销代码（可选）",
    applyPromoCode: "应用",

    paymentSection: "支付",
    selectCrypto: "选择加密货币",
    totalAmount: "总金额",

    submitAd: "提交广告",
    submitting: "提交中...",

    // Common
    required: "必填",
    optional: "可选",
    cancel: "取消",
    save: "保存",
    delete: "删除",
    edit: "编辑",
    view: "查看",
    search: "搜索",
    filter: "筛选",
    loading: "加载中...",
  },
}

export function getTranslation(lang: Language, key: string): string {
  const keys = key.split(".")
  let value: any = translations[lang]

  for (const k of keys) {
    value = value?.[k]
  }

  return value || key
}
