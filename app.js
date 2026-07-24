document.addEventListener('DOMContentLoaded', () => {

  // 1. ฐานข้อมูลการปล่อย GHG ย้อนหลัง 2562-2564 รายอำเภอ
  const historicalGHGByDistrict = {
    'ALL': [153046.66, 181678.60, 180220.64],
    'เมืองสกลนคร': [11200.50, 13150.20, 13285.49],
    'กุสุมาลย์': [8100.20, 9500.80, 9689.08],
    'พรรณานิคม': [8900.10, 9950.40, 10000.98],
    'พังโคน': [9100.00, 10500.30, 10658.29],
    'วานรนิวาส': [7200.40, 8000.10, 8084.59],
    'เต่างอย': [8500.00, 10200.00, 10602.06],
    'เจริญศิลป์': [8000.30, 9200.10, 9374.74],
    'คำตากล้า': [10800.00, 12500.00, 12670.54],
    'นิคมน้ำอูน': [8200.00, 9700.00, 9826.89],
    'อากาศอำนวย': [8100.00, 9500.00, 9647.41],
    'บ้านม่วง': [9500.00, 11000.00, 11194.91],
    'ค้อวัง': [7000.00, 8000.00, 8182.97],
    'ส่องดาว': [7800.00, 8800.00, 8901.76],
    'โพนนาแก้ว': [7500.00, 8700.00, 8896.55],
    'วาริชภูมิ': [8300.00, 9700.00, 9862.40],
    'โคกศรีสุพรรณ': [10200.00, 12000.00, 12189.40],
    'สว่างแดนดิน': [6500.00, 7500.00, 7642.71],
    'ภูพาน': [8100.00, 9400.00, 9509.87]
  };

  const base2564Data = {
    'ALL': 180220.64, 'เมืองสกลนคร': 13285.49, 'คำตากล้า': 12670.54, 'โคกศรีสุพรรณ': 12189.40,
    'บ้านม่วง': 11194.91, 'พังโคน': 10658.29, 'เต่างอย': 10602.06, 'พรรณานิคม': 10000.98,
    'วาริชภูมิ': 9862.40, 'นิคมน้ำอูน': 9826.89, 'กุสุมาลย์': 9689.08, 'อากาศอำนวย': 9647.41,
    'ภูพาน': 9509.87, 'เจริญศิลป์': 9374.74, 'ส่องดาว': 8901.76, 'โพนนาแก้ว': 8896.55,
    'ค้อวัง': 8182.97, 'วานรนิวาส': 8084.59, 'สว่างแดนดิน': 7642.71
  };

  function generatePredictions(base2564) {
    const bau = [base2564, base2564 * 1.025, base2564 * 1.050, base2564 * 1.075, base2564 * 1.100, base2564 * 1.125];
    const ai = [base2564, base2564 * 0.92, base2564 * 0.83, base2564 * 0.73, base2564 * 0.62, base2564 * 0.50];
    return { bau, ai };
  }

  // 2. พิกัดภูมิศาสตร์ 18 อำเภอ
  const districtCoords = {
    'เมืองสกลนคร': { lat: 17.1612, lng: 104.1472 },
    'กุสุมาลย์': { lat: 17.3308, lng: 104.3275 },
    'พรรณานิคม': { lat: 17.2858, lng: 103.9575 },
    'พังโคน': { lat: 17.3872, lng: 103.8115 },
    'วานรนิวาส': { lat: 17.5312, lng: 103.7588 },
    'เต่างอย': { lat: 16.9931, lng: 104.2051 },
    'เจริญศิลป์': { lat: 17.6167, lng: 103.5667 },
    'คำตากล้า': { lat: 17.8422, lng: 103.7388 },
    'นิคมน้ำอูน': { lat: 17.2033, lng: 103.7302 },
    'อากาศอำนวย': { lat: 17.5936, lng: 103.9786 },
    'บ้านม่วง': { lat: 17.8472, lng: 103.5681 },
    'ค้อวัง': { lat: 17.1500, lng: 103.9000 },
    'ส่องดาว': { lat: 17.3381, lng: 103.5411 },
    'โพนนาแก้ว': { lat: 17.0733, lng: 104.2886 },
    'วาริชภูมิ': { lat: 17.2917, lng: 103.6358 },
    'โคกศรีสุพรรณ': { lat: 16.9808, lng: 104.3006 },
    'สว่างแดนดิน': { lat: 17.4725, lng: 103.4583 },
    'ภูพาน': { lat: 16.9800, lng: 103.9800 }
  };

  // 3. ข้อมูลสถิติอำเภอ
  const districtData = {
    'ALL': { 
      totalGHG: 514945.90, scope1Pct: 92.88, scope1Val: 478285.04, 
      topSector: 'การปลูกข้าว', topSectorVal: '264,548.38 tCO2e (51.37%)', landfillGHG: 30164, 
      vsAvg: '—', trend: '—',
      recommendations: [
        'มุ่งเน้นการลดขยะฝังกลบในกลุ่ม Top 5 (เมืองสกลนคร, กุสุมาลย์, พรรณานิคม, พังโคน, วานรนิวาส)',
        'กระจายศูนย์คัดแยกขยะอินทรีย์ระดับอำเภอเพื่อลดปริมาณขยะก่อนเข้าหลุมฝังกลบ',
        'ยกระดับการจัดเก็บข้อมูลการปล่อยก๊าซเรือนกระจกให้ครอบคลุมทุก อบต./เทศบาล'
      ]
    },
    'เมืองสกลนคร': { totalGHG: 33753.61, scope1Pct: 92.1, scope1Val: 31086.87, topSector: 'การปลูกข้าว', topSectorVal: '15,210.40 tCO2e', landfillGHG: 2472, vsAvg: '+47.5%', trend: '▲ +52%', recommendations: ['จัดตั้งศูนย์คัดแยกขยะอินทรีย์ระดับเมือง และติดตั้งระบบ Methane Capture', 'บังคับคัดแยกขยะในกลุ่มธุรกิจ ตลาดสด และห้างสรรพสินค้า'] },
    'กุสุมาลย์': { totalGHG: 25781.39, scope1Pct: 93.4, scope1Val: 24080.12, topSector: 'การปลูกข้าว', topSectorVal: '12,800.10 tCO2e', landfillGHG: 2075, vsAvg: '+23.8%', trend: '▼ -32%', recommendations: ['ขยายผลโมเดลปุ๋ยหมักชุมชนเดิมให้ครอบคลุมทุกตำบล'] },
    'พรรณานิคม': { totalGHG: 31581.19, scope1Pct: 92.8, scope1Val: 29307.34, topSector: 'การปลูกข้าว', topSectorVal: '16,040.20 tCO2e', landfillGHG: 2063, vsAvg: '+23.1%', trend: '▲ +11%', recommendations: ['เร่งจัดทำระบบเบี่ยงเบนขยะ (Waste Diversion) ก่อนเข้าหลุมฝังกลบ'] },
    'พังโคน': { totalGHG: 28165.98, scope1Pct: 92.5, scope1Val: 26053.53, topSector: 'การปลูกข้าว', topSectorVal: '14,110.00 tCO2e', landfillGHG: 2052, vsAvg: '+22.4%', trend: '▼ -2%', recommendations: ['ยกระดับการจัดการขยะจากย่านพาณิชย์และตลาดสด'] },
    'วานรนิวาส': { totalGHG: 25907.96, scope1Pct: 93.1, scope1Val: 24120.31, topSector: 'การปลูกข้าว', topSectorVal: '13,050.80 tCO2e', landfillGHG: 1791, vsAvg: '+6.9%', trend: '▼ -7%', recommendations: ['ส่งเสริมการแปรรูปขยะเศษอาหารเป็นอาหารสัตว์ในระดับกลุ่มเกษตรกร'] },
    'เต่างอย': { totalGHG: 30472.62, scope1Pct: 92.2, scope1Val: 28095.75, topSector: 'การปลูกข้าว', topSectorVal: '15,800.30 tCO2e', landfillGHG: 1777, vsAvg: '+6.0%', trend: '▲ +67%', recommendations: ['ตรวจสอบหาสาเหตุการก้าวกระโดดของขยะฝังกลบ (+67%)'] },
    'เจริญศิลป์': { totalGHG: 30040.36, scope1Pct: 93.0, scope1Val: 27937.53, topSector: 'การปลูกข้าว', topSectorVal: '15,100.20 tCO2e', landfillGHG: 1726, vsAvg: '+3.0%', trend: '▲ +4%', recommendations: ['ส่งเสริมการคัดแยกขยะต้นทางในครัวเรือนผ่านกลไก อสม.'] },
    'คำตากล้า': { totalGHG: 32388.73, scope1Pct: 92.9, scope1Val: 30089.13, topSector: 'การปลูกข้าว', topSectorVal: '16,500.00 tCO2e', landfillGHG: 1708, vsAvg: '+1.9%', trend: '▼ -8%', recommendations: ['รักษาแนวโน้มการลดลงของขยะด้วยมาตรการ Zero Waste'] },
    'นิคมน้ำอูน': { totalGHG: 27128.14, scope1Pct: 93.2, scope1Val: 25283.42, topSector: 'การปลูกข้าว', topSectorVal: '13,900.50 tCO2e', landfillGHG: 1670, vsAvg: '-0.4%', trend: '▼ -17%', recommendations: ['ควรถอดบทเรียนมาตรการชุมชนในการลดขยะ (-17%)'] },
    'อากาศอำนวย': { totalGHG: 26672.17, scope1Pct: 92.7, scope1Val: 24725.10, topSector: 'การปลูกข้าว', topSectorVal: '13,200.10 tCO2e', landfillGHG: 1669, vsAvg: '-0.4%', trend: '▲ +142%', recommendations: ['เฝ้าระวังแนวโน้มขยะเพื่อป้องกันจุดเสี่ยงใหม่'] },
    'บ้านม่วง': { totalGHG: 29282.24, scope1Pct: 93.3, scope1Val: 27320.33, topSector: 'การปลูกข้าว', topSectorVal: '14,800.60 tCO2e', landfillGHG: 1531, vsAvg: '-8.7%', trend: '▲ +2%', recommendations: ['เน้นการคัดแยกขยะพลาสติกและบรรจุภัณฑ์ตั้งแต่ต้นทาง'] },
    'ค้อวัง': { totalGHG: 29718.30, scope1Pct: 92.6, scope1Val: 27519.14, topSector: 'การปลูกข้าว', topSectorVal: '15,200.00 tCO2e', landfillGHG: 1519, vsAvg: '-9.4%', trend: '▲ +69%', recommendations: ['สกัดกั้นการเพิ่มขึ้นของขยะโดยเน้นคัดแยกขยะเปียก'] },
    'ส่องดาว': { totalGHG: 26815.29, scope1Pct: 93.0, scope1Val: 24938.22, topSector: 'การปลูกข้าว', topSectorVal: '13,600.40 tCO2e', landfillGHG: 1512, vsAvg: '-9.8%', trend: '▼ -24%', recommendations: ['สนับสนุนงบประมาณเพิ่มประสิทธิภาพระบบจัดเก็บเดิม'] },
    'โพนนาแก้ว': { totalGHG: 27259.34, scope1Pct: 92.8, scope1Val: 25296.67, topSector: 'การปลูกข้าว', topSectorVal: '13,750.00 tCO2e', landfillGHG: 1454, vsAvg: '-13.2%', trend: '▲ +119%', recommendations: ['เร่งรณรงค์คัดแยกขยะเปียกในชุมชนริมน้ำ'] },
    'วาริชภูมิ': { totalGHG: 27324.99, scope1Pct: 93.1, scope1Val: 25440.00, topSector: 'การปลูกข้าว', topSectorVal: '13,800.00 tCO2e', landfillGHG: 1375, vsAvg: '-18.0%', trend: '▲ +19%', recommendations: ['รักษาการจัดการขยะเดิมและเพิ่มการทำปุ๋ยหมักเศษใบไม้'] },
    'โคกศรีสุพรรณ': { totalGHG: 30689.01, scope1Pct: 92.5, scope1Val: 28387.33, topSector: 'การปลูกข้าว', topSectorVal: '15,600.00 tCO2e', landfillGHG: 1357, vsAvg: '-19.0%', trend: '▲ +22%', recommendations: ['ส่งเสริมวิสาหกิจชุมชนรีไซเคิลแปรรูปขยะ'] },
    'สว่างแดนดิน': { totalGHG: 27801.03, scope1Pct: 93.2, scope1Val: 25910.56, topSector: 'การปลูกข้าว', topSectorVal: '14,000.00 tCO2e', landfillGHG: 1277, vsAvg: '-23.8%', trend: '▼ -48%', recommendations: ['ถอดบทเรียนความสำเร็จ (-48%) จัดทำคู่มือปฏิบัติการ'] },
    'ภูพาน': { totalGHG: 24163.55, scope1Pct: 93.5, scope1Val: 22592.92, topSector: 'การปลูกข้าว', topSectorVal: '12,100.00 tCO2e', landfillGHG: 1137, vsAvg: '-32.2%', trend: '▲ +1%', recommendations: ['มุ่งสู่การเป็น Zero Landfill District แห่งแรก'] }
  };

  // 4. ฐานข้อมูลใหม่: Waste Journey & Circularity Tracker Data (รายอำเภอ)
  const wasteCircularityData = {
    'ALL': {
      score: 72,
      target: 70,
      stories: [
        { title: '🍃 ปุ๋ยหมัก / ขยะอินทรีย์', colorTag: 'green', statusText: '🟢 ประโยชน์ชุมชน', statVal: '2,840 ตัน/ปี', ghgVal: '🌱 ลด GHG 245.2 tCO2e', tooltip: 'ขยะเปียกจากตลาดสดสกลนครและชุมชน 18 อำเภอ รวม 2,840 ตัน ถูกแปรรูปเป็นปุ๋ยอินทรีย์แจกจ่ายกลุ่มเกษตรกร ช่วยลดค่าปุ๋ยเคมีได้กว่า 850,000 บาท/ปี' },
        { title: '♻️ ขยะรีไซเคิล & ธนาคารขยะ', colorTag: 'blue', statusText: '🔵 รีไซเคิลหมุนเวียน', statVal: '1,250 ตัน/ปี', ghgVal: '🌍 ลด GHG 320.0 tCO2e', tooltip: 'ขวดพลาสติก PET 8 ตัน และกระดาษ/โลหะ เข้าสู่ธนาคารขยะชุมชน นำไปรีไซเคิลเป็นเส้นใยทอเสื้อผ้าและแปรรูปอุตสาหกรรม สร้างรายได้หมุนเวียนชุมชน' }
      ],
      nonRecyclable: [
        { title: '⚡ ขยะเชื้อเพลิง RDF', pct: '12%', colorClass: 'orange', desc: 'ขยะพลาสติกปนเปื้อน นำไปคัดแยกและอัดก้อนส่งโรงปูนซีเมนต์ ใช้เป็นพลังงานทดแทนถ่านหิน' },
        { title: '☣️ ขยะอันตราย & ติดเชื้อ', pct: '3%', colorClass: 'red', desc: 'ถุงมือ หลอดไฟ ขยะติดเชื้อ รวบรวมส่งศูนย์กำจัดขยะอันตรายจังหวัด เพื่อเผาทำลายอย่างเป็นระบบตามมาตรฐาน' },
        { title: '🚜 ขยะฝังกลบปลอดภัย', pct: '15%', colorClass: 'gray', desc: 'ขยะที่ไม่สามารถแปรรูปได้ เข้าสู่หลุมฝังกลบถูกสุขลักษณะ (Sanitary Landfill) พร้อมระบบดักก๊าซมีเทน' }
      ],
      flow: [
        { origin: 'ครัวเรือน & ตลาดสด', sorter: 'ศูนย์คัดแยกขยะเทศบาล', destination: 'โรงหมักปุ๋ยชีวภาพ (48%)' },
        { origin: 'ร้านค้า & ชุมชน', sorter: 'ธนาคารขยะชุมชน 18 อำเภอ', destination: 'โรงงานรีไซเคิล PET/กระดาษ (24%)' },
        { origin: 'ขยะปนเปื้อนทั่วไป', sorter: 'โรงอัดก้อน RDF จังหวัด', destination: 'โรงงานปูนซีเมนต์พลังงานทดแทน (12%)' },
        { origin: 'สถานพยาบาล & ชุมชน', sorter: 'จุดรวบรวมขยะอันตรายจังหวัด', destination: 'ศูนย์กำจัดขยะอันตรายปลอดภัย (3%)' },
        { origin: 'ขยะคงเหลือทั่วไป', sorter: 'สถานีขนถ่ายขยะเทศบาล', destination: 'หลุมฝังกลบ Sanitary Landfill (15%)' }
      ]
    },
    'เมืองสกลนคร': {
      score: 68, target: 70,
      stories: [
        { title: '🍃 ปุ๋ยหมัก / ขยะอินทรีย์', colorTag: 'green', statusText: '🟢 ประโยชน์ชุมชน', statVal: '420 ตัน/ปี', ghgVal: '🌱 ลด GHG 36.2 tCO2e', tooltip: 'ขยะเปียกจากตลาดสดเทศบาลเมืองสกลนคร 420 ตัน ถูกเปลี่ยนเป็นปุ๋ยชีวภาพแจกเกษตรกร ช่วยลดค่าปุ๋ยเคมีได้ 120,000 บาท' },
        { title: '♻️ ขยะรีไซเคิล & ธนาคารขยะ', colorTag: 'blue', statusText: '🔵 รีไซเคิลหมุนเวียน', statVal: '210 ตัน/ปี', ghgVal: '🌍 ลด GHG 54.6 tCO2e', tooltip: 'ขวดพลาสติก PET และขวดแก้ว เข้าสู่ธนาคารขยะเทศบาล นำไปรีไซเคิลแปรรูป' }
      ],
      nonRecyclable: [
        { title: '⚡ ขยะเชื้อเพลิง RDF', pct: '14%', colorClass: 'orange', desc: 'ขยะพลาสติกปนเปื้อนจากย่านพาณิชย์ นำไปอัดก้อนส่งโรงปูนซีเมนต์' },
        { title: '☣️ ขยะอันตราย & ติดเชื้อ', pct: '4%', colorClass: 'red', desc: 'ขยะติดเชื้อโรงพยาบาลศูนย์สกลนคร ส่งเผาทำลายอุณหภูมิสูงมาตรฐาน' },
        { title: '🚜 ขยะฝังกลบปลอดภัย', pct: '18%', colorClass: 'gray', desc: 'ขยะทั่วไปส่งเข้าหลุมฝังกลบศูนย์กำจัดขยะเทศบาลนครสกลนคร' }
      ],
      flow: [
        { origin: 'ตลาดสด & ร้านค้าเมือง', sorter: 'ศูนย์คัดแยกเทศบาลนคร', destination: 'โรงหมักปุ๋ยเมืองสกลนคร (45%)' },
        { origin: 'อาคารพาณิชย์ & บ้านเรือน', sorter: 'ธนาคารขยะรีไซเคิล', destination: 'โรงงานแปรรูปพลาสติก (23%)' },
        { origin: 'ขยะปนเปื้อนย่านธุรกิจ', sorter: 'โรงคัดแยก RDF', destination: 'โรงปูนซีเมนต์ (14%)' }
      ]
    },
    'เต่างอย': {
      score: 82, target: 70,
      stories: [
        { title: '🍃 ปุ๋ยหมัก / ขยะอินทรีย์', colorTag: 'green', statusText: '🟢 ประโยชน์ชุมชน', statVal: '180 ตัน/ปี', ghgVal: '🌱 ลด GHG 15.8 tCO2e', tooltip: 'ขยะเปียกจากตลาดสดเต่างอย 15 ตัน/เดือน ถูกเปลี่ยนเป็นปุ๋ยชีวภาพแจกเกษตรกรเต่างอย ช่วยลดค่าปุ๋ยเคมีได้ 45,000 บาท' },
        { title: '♻️ ขยะรีไซเคิล & ธนาคารขยะ', colorTag: 'blue', statusText: '🔵 รีไซเคิลหมุนเวียน', statVal: '95 ตัน/ปี', ghgVal: '🌍 ลด GHG 24.7 tCO2e', tooltip: 'ขวด PET จากแหล่งท่องเที่ยวพญาเต่างอย ถูกส่งเข้าธนาคารขยะชุมชนทอเป็นเสื้อผ้า' }
      ],
      nonRecyclable: [
        { title: '⚡ ขยะเชื้อเพลิง RDF', pct: '8%', colorClass: 'orange', desc: 'ขยะพลาสติกปนเปื้อน คัดแยกส่งโรงงานปูนซีเมนต์' },
        { title: '☣️ ขยะอันตราย & ติดเชื้อ', pct: '2%', colorClass: 'red', desc: 'รวบรวมส่งศูนย์กำจัดขยะอันตรายจังหวัด' },
        { title: '🚜 ขยะฝังกลบปลอดภัย', pct: '10%', colorClass: 'gray', desc: 'ขยะคงเหลือเข้าสู่หลุมฝังกลบ Sanitary Landfill' }
      ],
      flow: [
        { origin: 'ตลาดเต่างอย & แหล่งท่องเที่ยว', sorter: 'ศูนย์คัดแยกเต่างอย', destination: 'โรงหมักปุ๋ยชีวภาพเต่างอย (60%)' },
        { origin: 'ชุมชนท่องเที่ยว', sorter: 'ธนาคารขยะพญาเต่างอย', destination: 'โรงงานรีไซเคิลเส้นใย (20%)' }
      ]
    }
  };

  // เติมข้อมูล Fallback สำหรับอำเภอที่เหลือให้ครบถ้วน
  Object.keys(districtCoords).forEach(dKey => {
    if (!wasteCircularityData[dKey]) {
      wasteCircularityData[dKey] = {
        score: Math.floor(65 + Math.random() * 20),
        target: 70,
        stories: [
          { title: '🍃 ปุ๋ยหมัก / ขยะอินทรีย์', colorTag: 'green', statusText: '🟢 ประโยชน์ชุมชน', statVal: '120 ตัน/ปี', ghgVal: '🌱 ลด GHG 10.4 tCO2e', tooltip: `ขยะเปียกจากตลาดสด อ.${dKey} ถูกเปลี่ยนเป็นปุ๋ยชีวภาพแจกเกษตรกร ช่วยลดค่าใช้จ่ายเกษตรกรในพื้นที่` },
          { title: '♻️ ขยะรีไซเคิล & ธนาคารขยะ', colorTag: 'blue', statusText: '🔵 รีไซเคิลหมุนเวียน', statVal: '65 ตัน/ปี', ghgVal: '🌍 ลด GHG 16.9 tCO2e', tooltip: `บรรจุภัณฑ์พลาสติกและแก้วใน อ.${dKey} เข้าสู่ธนาคารขยะรีไซเคิลชุมชน` }
        ],
        nonRecyclable: [
          { title: '⚡ ขยะเชื้อเพลิง RDF', pct: '10%', colorClass: 'orange', desc: 'ขยะพลาสติกปนเปื้อน คัดแยกส่งโรงปูนซีเมนต์พลังงานทดแทน' },
          { title: '☣️ ขยะอันตราย & ติดเชื้อ', pct: '3%', colorClass: 'red', desc: 'รวบรวมส่งศูนย์กำจัดขยะอันตรายจังหวัดเผาทำลายมาตรฐาน' },
          { title: '🚜 ขยะฝังกลบปลอดภัย', pct: '12%', colorClass: 'gray', desc: 'ขยะส่วนที่ไม่สามารถแปรรูปได้ เข้าสู่หลุมฝังกลบถูกสุขลักษณะ' }
        ],
        flow: [
          { origin: `ครัวเรือน อ.${dKey}`, sorter: `ศูนย์คัดแยก อ.${dKey}`, destination: 'โรงหมักปุ๋ยชุมชน (50%)' },
          { origin: 'ร้านค้าในพื้นที่', sorter: 'ธนาคารขยะชุมชน', destination: 'โรงงานรีไซเคิล (25%)' },
          { origin: 'ขยะทั่วไปคงเหลือ', sorter: 'สถานีขนถ่ายขยะ', destination: 'หลุมฝังกลบ Sanitary Landfill (12%)' }
        ]
      };
    }
  });

  // 5. ข้อมูลตารางเวลารถเก็บขยะ
  const districtSchedules = {
    'เมืองสกลนคร': [
      { district: 'เมืองสกลนคร', zone: 'โซน 1: ชุมชนธาตุเชิงชุม & ย่านเมืองเก่า', days: 'จันทร์ & พฤหัสบดี', shift: 'morning', time: '☀️ ช่วงเช้า (08:00 - 12:00)' },
      { district: 'เมืองสกลนคร', zone: 'โซน 2: ศูนย์ราชการ & ตลาดสดเทศบาล', days: 'จันทร์ & พฤหัสบดี', shift: 'afternoon', time: '⛅ ช่วงบ่าย (13:00 - 17:00)' }
    ],
    'กุสุมาลย์': [
      { district: 'กุสุมาลย์', zone: 'โซน 1: เทศบาลตำบลกุสุมาลย์ & ตลาดชุมชน', days: 'จันทร์ & พฤหัสบดี', shift: 'morning', time: '☀️ ช่วงเช้า (08:00 - 12:00)' },
      { district: 'กุสุมาลย์', zone: 'โซน 2: หมู่บ้านรอบนอก & พื้นที่เกษตร', days: 'จันทร์ & พฤหัสบดี', shift: 'afternoon', time: '⛅ ช่วงบ่าย (13:00 - 17:00)' }
    ]
  };

  // เติม Schedule ให้ครบ 18 อำเภอ
  Object.keys(districtCoords).forEach(dKey => {
    if (!districtSchedules[dKey]) {
      districtSchedules[dKey] = [
        { district: dKey, zone: `โซน 1: เทศบาล/อบต. ${dKey} & ตลาดสด`, days: 'จันทร์ & พฤหัสบดี', shift: 'morning', time: '☀️ ช่วงเช้า (08:00 - 12:00)' },
        { district: dKey, zone: `โซน 2: ชุมชนที่พักอาศัย อ.${dKey}`, days: 'อังคาร & ศุกร์', shift: 'afternoon', time: '⛅ ช่วงบ่าย (13:00 - 17:00)' }
      ];
    }
  });

  // 6. Router & Navigation Setup
  const navButtons = document.querySelectorAll('.nav-btn');
  const pages = document.querySelectorAll('.page-content');
  const pageTitle = document.getElementById('page-title');

  const titles = {
    overview: 'ภาพรวมการปล่อยก๊าซเรือนกระจกและแผนที่จังหวัดสกลนคร',
    circularity: 'Waste Journey & Circularity Tracker (ระบบติดตามปลายทางขยะ & ดัชนีระบบหมุนเวียน)',
    carbon: 'วิเคราะห์การปล่อยคาร์บอน แยกตาม 8 ภาคส่วน',
    landfill: 'วิเคราะห์การจัดการขยะฝังกลบ (Landfill Waste Analysis)',
    predictions: 'AI พยากรณ์แนวโน้มและเป้าหมายการลดคาร์บอน',
    schedule: 'ตารางเวลารถเก็บขยะเทศบาลประจำสัปดาห์ (รายอำเภอ)'
  };

  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetPage = btn.getAttribute('data-target');
      navButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      pages.forEach(page => {
        page.classList.remove('active');
        if (page.id === targetPage) page.classList.add('active');
      });

      pageTitle.textContent = titles[targetPage] || 'Dashboard';
      
      setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
        if (targetPage === 'overview' && map) {
          map.invalidateSize();
        }
      }, 150);
    });
  });

  // 7. Chart Defaults & Initialization
  Chart.defaults.color = '#5A6E85';
  Chart.defaults.font.family = 'IBM Plex Sans Thai';

  // Overview Line Chart
  const ctxOverview = document.getElementById('overviewChart').getContext('2d');
  let overviewChartInstance = new Chart(ctxOverview, {
    type: 'line',
    data: {
      labels: ['ปี พ.ศ. 2562', 'ปี พ.ศ. 2563', 'ปี พ.ศ. 2564'],
      datasets: [{
        label: 'ปริมาณปล่อยก๊าซเรือนกระจก (tCO2e)',
        data: historicalGHGByDistrict['ALL'],
        borderColor: '#3770BF', 
        backgroundColor: 'rgba(55, 112, 191, 0.15)', 
        fill: true, 
        tension: 0.25,
        pointBackgroundColor: '#91C70B',
        pointRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { ticks: { padding: 8 }, grid: { drawBorder: false } },
        y: { ticks: { padding: 8 }, beginAtZero: false }
      }
    }
  });

  // Type Chart
  const ctxType = document.getElementById('typeChart').getContext('2d');
  new Chart(ctxType, {
    type: 'doughnut',
    data: {
      labels: ['การปลูกข้าว', 'การขนส่งทางถนน', 'ปศุสัตว์', 'ฝังกลบขยะ', 'พลังงานที่พักอาศัย', 'พลังงานธุรกิจ', 'น้ำเสีย', 'ดินที่จัดการ'],
      datasets: [{
        data: [264548.38, 101814.17, 63909.36, 30164.12, 25856.93, 10803.93, 8969.74, 8879.27],
        backgroundColor: [
          '#3770BF', '#E76168', '#91C70B', '#3b82f6', 
          '#a855f7', '#10b981', '#ec4899', '#6366f1'
        ]
      }]
    },
    options: { 
      responsive: true, 
      maintainAspectRatio: false, 
      plugins: { 
        legend: { position: 'right', labels: { boxWidth: 14, padding: 12 } } 
      } 
    }
  });

  // Landfill Chart
  const ctxLandfill = document.getElementById('landfillChart').getContext('2d');
  const landfillLabels = ['เมืองสกลนคร', 'กุสุมาลย์', 'พรรณานิคม', 'พังโคน', 'วานรนิวาส', 'เต่างอย', 'เจริญศิลป์', 'คำตากล้า', 'นิคมน้ำอูน', 'อากาศอำนวย', 'บ้านม่วง', 'ค้อวัง', 'ส่องดาว', 'โพนนาแก้ว', 'วาริชภูมิ', 'โคกศรีสุพรรณ', 'สว่างแดนดิน', 'ภูพาน'];
  const landfillDataArr = [2472, 2075, 2063, 2052, 1791, 1777, 1726, 1708, 1670, 1669, 1531, 1519, 1512, 1454, 1375, 1357, 1277, 1137];
  const barColors = landfillDataArr.map(val => val >= 2000 ? '#E76168' : val >= 1676 ? '#D99B00' : '#3770BF');

  new Chart(ctxLandfill, {
    type: 'bar',
    data: {
      labels: landfillLabels,
      datasets: [
        { type: 'bar', label: 'ปริมาณ GHG (tCO2e)', data: landfillDataArr, backgroundColor: barColors, borderRadius: 6, barPercentage: 0.55 },
        { type: 'line', label: 'ค่าเฉลี่ยจังหวัด (1,676 tCO2e)', data: Array(18).fill(1676), borderColor: '#1A2E4B', borderWidth: 2, borderDash: [4, 4], pointRadius: 0 }
      ]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, max: 2600 } } }
  });

  // Prediction Chart
  const ctxPred = document.getElementById('predictionChart').getContext('2d');
  let predChartInstance = new Chart(ctxPred, {
    type: 'line',
    data: {
      labels: ['2564 (จริง)', '2565 (P)', '2566 (P)', '2567 (P)', '2568 (P)', '2569 (P)'],
      datasets: [
        { label: 'BAU Trend (แนวโน้มปกติ)', data: [], borderColor: '#E76168', borderDash: [6, 6], borderWidth: 2.5 },
        { label: 'AI Plan (เป้าหมาย AI Policy)', data: [], borderColor: '#3770BF', backgroundColor: 'rgba(55, 112, 191, 0.25)', fill: true, borderWidth: 2.5 }
      ]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'top' } } }
  });

  // 8. Leaflet Map Initialization
  let map = L.map('districtMap').setView([17.25, 103.95], 9);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '© OpenStreetMap'
  }).addTo(map);

  let mapMarkers = {};

  Object.keys(districtCoords).forEach(dName => {
    const coords = districtCoords[dName];
    const dInfo = districtData[dName];
    const landfillVal = dInfo ? dInfo.landfillGHG : 0;

    let colorHex = '#3770BF';
    let badgeText = 'ต่ำกว่าเฉลี่ย';
    let badgeBg = '#E2F0D9';
    let badgeColor = '#385723';

    if (landfillVal >= 2000) {
      colorHex = '#E76168';
      badgeText = 'สูงกว่าเฉลี่ย';
      badgeBg = '#FCE4D6';
      badgeColor = '#C65911';
    } else if (landfillVal >= 1676) {
      colorHex = '#D99B00';
      badgeText = 'ใกล้เคียงค่าเฉลี่ย';
      badgeBg = '#FFF2CC';
      badgeColor = '#806000';
    }

    const circleMarker = L.circleMarker([coords.lat, coords.lng], {
      radius: 11,
      fillColor: colorHex,
      color: '#FFFFFF',
      weight: 2,
      opacity: 1,
      fillOpacity: 0.9
    }).addTo(map);

    const popupContent = `
      <div class="map-popup-box">
        <h4>อ. ${dName}</h4>
        <p>🗑️ ขยะฝังกลบ: <strong>${landfillVal.toLocaleString()} tCO2e</strong></p>
        <p>📉 GHG รวมปี 2564: <strong>${dInfo.totalGHG.toLocaleString()} tCO2e</strong></p>
        <span class="badge" style="background:${badgeBg}; color:${badgeColor};">${badgeText}</span>
      </div>
    `;

    circleMarker.bindPopup(popupContent);
    circleMarker.on('click', () => updateDashboard(dName));
    mapMarkers[dName] = circleMarker;
  });

  // 9. Render Functions for Feature A, B, C (Waste Journey & Circularity)
  function renderWasteCircularity(distKey) {
    const cData = wasteCircularityData[distKey] || wasteCircularityData['ALL'];

    // Update Header & Gauge
    const circDistrictTitle = document.getElementById('circDistrictTitle');
    const circScoreVal = document.getElementById('circScoreVal');
    const circTargetSub = document.getElementById('circTargetSub');
    const circProgressBar = document.getElementById('circProgressBar');

    if (circDistrictTitle) circDistrictTitle.innerText = `🔄 Waste Journey & Circularity Tracker (${distKey === 'ALL' ? 'ภาพรวมทั้งจังหวัด' : 'อ.' + distKey})`;
    if (circScoreVal) circScoreVal.innerText = cData.score;
    if (circProgressBar) circProgressBar.style.width = `${cData.score}%`;
    
    if (circTargetSub) {
      const isAchieved = cData.score >= cData.target;
      circTargetSub.innerText = `เป้าหมายประจำเดือน: ${cData.target}% (${isAchieved ? '🎯 บรรลุเป้าหมายแล้ว' : '⚡ กำลังเร่งรัดมาตรการ'})`;
    }

    // Render Feature A: Storytelling Cards
    const storyCardsGrid = document.getElementById('storyCardsGrid');
    if (storyCardsGrid && cData.stories) {
      storyCardsGrid.innerHTML = cData.stories.map(st => `
        <div class="story-card">
          <div class="story-card-head">
            <h4>${st.title}</h4>
            <span class="badge-status ${st.colorTag}">${st.statusText}</span>
          </div>
          <div class="story-stat-num">${st.statVal}</div>
          <div class="story-ghg-badge">${st.ghgVal}</div>
          <p class="sub-title">💡 วางเมาส์ชี้การ์ดเพื่อดู Impact ทางสิ่งแวดล้อมและเศรษฐกิจชุมชน</p>

          <div class="story-tooltip">
            <strong> Impact Story:</strong><br>
            "${st.tooltip}"
          </div>
        </div>
      `).join('');
    }

    // Render Feature B: Non-Recyclable Transparency Section
    const nonRecyclableGrid = document.getElementById('nonRecyclableGrid');
    if (nonRecyclableGrid && cData.nonRecyclable) {
      nonRecyclableGrid.innerHTML = cData.nonRecyclable.map(item => `
        <div class="non-rec-card ${item.colorClass}">
          <div class="non-rec-head">
            <h4>${item.title}</h4>
            <span class="badge-status ${item.colorClass}">Transparency</span>
          </div>
          <div class="non-rec-pct ${item.colorClass}">${item.pct}</div>
          <div class="non-rec-desc">
            ${item.desc}
          </div>
        </div>
      `).join('');
    }

    // Render Feature C: Interactive Waste Flow Nodes
    const wasteFlowContainer = document.getElementById('wasteFlowContainer');
    if (wasteFlowContainer && cData.flow) {
      wasteFlowContainer.innerHTML = cData.flow.map(fl => `
        <div class="flow-node-row">
          <div class="node-box">
            <span class="node-title">🏡 ${fl.origin}</span>
            <span class="node-sub">ต้นทางกำเนิดขยะ</span>
          </div>
          <div class="flow-arrow">➔</div>
          <div class="node-box">
            <span class="node-title">🏢 ${fl.sorter}</span>
            <span class="node-sub">จุดคัดแยก & รวบรวม</span>
          </div>
          <div class="flow-arrow">➔</div>
          <div class="node-box">
            <span class="node-title">🏭 ${fl.destination}</span>
            <span class="node-sub">ปลายทางแปรรูป / กำจัด</span>
          </div>
        </div>
      `).join('');
    }
  }

  // 10. Dynamic Dashboard Sync & Control Center
  const districtSelect = document.getElementById('districtSelect');
  const scheduleDistrictSelect = document.getElementById('scheduleDistrictSelect');
  const simSlider = document.getElementById('simSlider');
  const sliderVal = document.getElementById('sliderVal');
  const top5Items = document.querySelectorAll('.top5-item');
  const scheduleTableBody = document.getElementById('scheduleTableBody');
  const scheduleDistrictTitle = document.getElementById('scheduleDistrictTitle');

  function renderScheduleTable(distKey) {
    let rowsToRender = [];

    if (distKey === 'ALL') {
      Object.keys(districtSchedules).forEach(key => {
        rowsToRender = rowsToRender.concat(districtSchedules[key]);
      });
      scheduleDistrictTitle.innerHTML = `🚛 กำหนดการเดินรถเก็บขยะ (แสดงทุกอำเภอในจังหวัดสกลนคร)`;
    } else if (districtSchedules[distKey]) {
      rowsToRender = districtSchedules[distKey];
      scheduleDistrictTitle.innerHTML = `🚛 กำหนดการเดินรถเก็บขยะ (เฉพาะ อ. ${distKey})`;
    } else {
      rowsToRender = [];
    }

    if (rowsToRender.length === 0) {
      scheduleTableBody.innerHTML = `<tr><td colspan="4" style="text-align:center; color: var(--text-secondary);">ไม่พบข้อมูลกำหนดการรถเก็บขยะ</td></tr>`;
      return;
    }

    scheduleTableBody.innerHTML = rowsToRender.map(item => `
      <tr>
        <td><span class="badge-day">อ. ${item.district}</span></td>
        <td><strong>${item.zone}</strong></td>
        <td><span class="badge-day">${item.days}</span></td>
        <td><span class="badge-shift ${item.shift}">${item.time}</span></td>
      </tr>
    `).join('');
  }

  function updateDashboard(distKey) {
    const d = districtData[distKey] || districtData['ALL'];
    
    // Sync Dropdowns
    districtSelect.value = distKey;
    if (scheduleDistrictSelect) scheduleDistrictSelect.value = distKey;

    // อัปเดตกราฟ Overview
    if (overviewChartInstance) {
      const histData = historicalGHGByDistrict[distKey] || historicalGHGByDistrict['ALL'];
      overviewChartInstance.data.datasets[0].data = histData;
      overviewChartInstance.update();

      document.getElementById('overviewChartTitle').innerText = distKey === 'ALL' 
        ? 'แนวโน้มการปล่อยก๊าซเรือนกระจกย้อนหลัง ทั้งจังหวัด (2562 - 2564)' 
        : `แนวโน้มการปล่อยก๊าซเรือนกระจกย้อนหลัง อ.${distKey} (2562 - 2564)`;
    }

    // อัปเดต Leaflet Map
    if (distKey !== 'ALL' && districtCoords[distKey]) {
      const coords = districtCoords[distKey];
      map.setView([coords.lat, coords.lng], 11, { animate: true });
      if (mapMarkers[distKey]) mapMarkers[distKey].openPopup();
    } else {
      map.setView([17.25, 103.95], 9, { animate: true });
    }

    top5Items.forEach(item => {
      if (item.getAttribute('data-district') === distKey) {
        item.classList.add('active-district');
      } else {
        item.classList.remove('active-district');
      }
    });

    // อัปเดต Global KPIs
    document.getElementById('kpi-total-ghg').innerHTML = `${d.totalGHG.toLocaleString('en-US', {minimumFractionDigits: 2})} <span class="unit">tCO2e</span>`;
    document.getElementById('kpi-sub-total').innerText = distKey === 'ALL' ? 'จากข้อมูลจริง 18 อำเภอ' : `ข้อมูลสะสมเฉพาะ อ.${distKey}`;
    document.getElementById('kpi-scope1-pct').innerHTML = `${d.scope1Pct} <span class="unit">%</span>`;
    document.getElementById('kpi-scope1-val').innerText = `${d.scope1Val.toLocaleString('en-US')} tCO2e`;
    document.getElementById('kpi-top-sector').innerText = d.topSector;
    document.getElementById('kpi-top-sector-val').innerText = d.topSectorVal;

    // อัปเดต AI Insights
    document.getElementById('aiInsightTitle').innerText = distKey === 'ALL' ? 'ภาพรวมจังหวัด' : `อำเภอ${distKey}`;
    document.getElementById('aiTagPill').innerText = distKey === 'ALL' ? 'PROVINCE OVERVIEW' : `DISTRICT: ${distKey.toUpperCase()}`;
    document.getElementById('insTotalLandfill').innerText = d.landfillGHG.toLocaleString('en-US');
    document.getElementById('insVsAvg').innerText = d.vsAvg;
    document.getElementById('insTrend').innerText = d.trend;

    if (distKey === 'ALL') {
      document.getElementById('aiInsightText').innerHTML = `จังหวัดสกลนครปล่อย GHG จากการฝังกลบขยะรวม <strong>30,164 tCO2e</strong> ตลอด 3 ปี (2562–2564) อำเภอที่ปล่อยสูงสุดคือ <strong>เมืองสกลนคร (2,472 tCO2e)</strong> สูงกว่าค่าเฉลี่ยจังหวัด 47.5%`;
    } else {
      document.getElementById('aiInsightText').innerHTML = `อำเภอ<strong>${distKey}</strong> มีการปล่อย GHG จากขยะฝังกลบสะสม <strong>${d.landfillGHG.toLocaleString()} tCO2e</strong> แนวโน้มการเปลี่ยนแปลง <strong>${d.trend}</strong>`;
    }

    const recListContainer = document.getElementById('recommendList');
    if (recListContainer && d.recommendations) {
      recListContainer.innerHTML = d.recommendations.map((item, idx) => `
        <div class="rec-item">
          <span class="rec-num">0${idx + 1}</span>
          <span class="rec-text">${item}</span>
        </div>
      `).join('');
    }

    // อัปเดตกราฟ Predictions
    const baseVal = base2564Data[distKey] || base2564Data['ALL'];
    const predData = generatePredictions(baseVal);

    if (predChartInstance) {
      predChartInstance.data.datasets[0].data = predData.bau;
      predChartInstance.data.datasets[1].data = predData.ai;
      predChartInstance.options.scales = {
        y: { suggestedMin: 0, suggestedMax: Math.max(...predData.bau) * 1.15 }
      };
      predChartInstance.update();
    }

    // อัปเดตฟีเจอร์ Waste Journey & Circularity Tracker (Feature A, B, C)
    renderWasteCircularity(distKey);

    // อัปเดตตารางรถขยะ
    renderScheduleTable(distKey);
    updateSimulator();
  }

  function updateSimulator() {
    const distKey = districtSelect.value;
    const d = districtData[distKey] || districtData['ALL'];
    const pct = parseInt(simSlider.value);
    
    sliderVal.innerText = `${pct}%`;
    const baseline = d.landfillGHG;
    const reduced = (baseline * (pct / 100));
    const remain = baseline - reduced;
    const cars = Math.round(reduced / 4.6);

    document.getElementById('simReduced').innerText = reduced.toLocaleString('en-US', {maximumFractionDigits: 1});
    document.getElementById('simRemain').innerText = remain.toLocaleString('en-US', {maximumFractionDigits: 1});
    document.getElementById('simCarEq').innerText = `≈ ${cars.toLocaleString('en-US')}`;
  }

  // Event Listeners
  districtSelect.addEventListener('change', (e) => updateDashboard(e.target.value));
  
  if (scheduleDistrictSelect) {
    scheduleDistrictSelect.addEventListener('change', (e) => updateDashboard(e.target.value));
  }

  top5Items.forEach(item => {
    item.addEventListener('click', () => updateDashboard(item.getAttribute('data-district')));
  });
  simSlider.addEventListener('input', updateSimulator);

  // Initial Dashboard Load
  updateDashboard('ALL');
});