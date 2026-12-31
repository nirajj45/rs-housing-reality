import React, { useState, useMemo } from 'react';
import { Calculator, IndianRupee, Percent, Calendar, ShieldCheck } from 'lucide-react';

export default function RoiEmiCalculator() {
  const [propertyPrice, setPropertyPrice] = useState(5839000); // ₹58.39 Lakh (Charholi 2 BHK)
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  const presets = [
    { label: 'Charholi 2 BHK (₹58.39L)', price: 5839000 },
    { label: 'New Gateway 2 BHK (₹61L)', price: 6100000 },
    { label: 'Skyline 2 BHK (₹65L)', price: 6500000 },
    { label: 'Mangalam 2 BHK (₹66.99L)', price: 6699491 },
    { label: 'Codename 2 BHK (₹78.45L)', price: 7845000 },
  ];

  const computedMetrics = useMemo(() => {
    const downPaymentAmount = (propertyPrice * downPaymentPercent) / 100;
    const loanAmount = propertyPrice - downPaymentAmount;
    const monthlyRate = interestRate / 12 / 100;
    const totalMonths = tenureYears * 12;

    let emi = 0;
    if (monthlyRate > 0) {
      emi =
        (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1);
    } else {
      emi = loanAmount / totalMonths;
    }

    const totalPayment = emi * totalMonths;
    const totalInterest = totalPayment - loanAmount;
    const principalShare = ((loanAmount / totalPayment) * 100).toFixed(1);
    const interestShare = ((totalInterest / totalPayment) * 100).toFixed(1);

    return {
      downPaymentAmount: Math.round(downPaymentAmount),
      loanAmount: Math.round(loanAmount),
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalPayment: Math.round(totalPayment),
      principalShare,
      interestShare,
    };
  }, [propertyPrice, downPaymentPercent, interestRate, tenureYears]);

  const formatINR = (val) => {
    if (val >= 10000000) {
      return `₹${(val / 10000000).toFixed(2)} Cr`;
    } else if (val >= 100000) {
      return `₹${(val / 100000).toFixed(2)} Lakh`;
    }
    return `₹${val.toLocaleString('en-IN')}`;
  };

  return (
    <section id="calculator" className="py-16 sm:py-20 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 text-amber-800 text-xs font-extrabold uppercase tracking-widest bg-amber-100 px-3.5 py-1 rounded-full border border-amber-200">
            <Calculator className="w-3.5 h-3.5 text-amber-700" /> Financial Planning Tool
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-slate-950">
            Home Loan <span className="gold-gradient-text">EMI Estimator</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
            Estimate monthly home loan EMIs using supplied project price points or adjust the sliders to match your budget and loan terms.
          </p>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap justify-center gap-2">
          {presets.map((preset) => (
            <button
              key={preset.label}
              onClick={() => setPropertyPrice(preset.price)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                propertyPrice === preset.price
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-amber-500'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Main Box */}
        <div className="bg-slate-50 rounded-3xl shadow-fresh border border-slate-200 p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center text-left">
            {/* Sliders */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-bold text-slate-900">
                  <label htmlFor="emi-price" className="flex items-center gap-1.5">
                    <IndianRupee className="w-4 h-4 text-amber-600" /> Property Price
                  </label>
                  <span className="text-base text-amber-800 font-serif font-extrabold bg-amber-100 px-3 py-1 rounded-xl border border-amber-200">
                    {formatINR(propertyPrice)}
                  </span>
                </div>
                <input
                  id="emi-price"
                  type="range"
                  min={4000000}
                  max={13000000}
                  step={50000}
                  value={propertyPrice}
                  onChange={(e) => setPropertyPrice(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                  <span>₹40 Lakh</span>
                  <span>₹85 Lakh</span>
                  <span>₹1.30 Cr</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-bold text-slate-900">
                  <label htmlFor="emi-dp" className="flex items-center gap-1.5">
                    <Percent className="w-4 h-4 text-amber-600" /> Down Payment
                  </label>
                  <span className="text-sm text-slate-900 font-bold">
                    {downPaymentPercent}% ({formatINR(computedMetrics.downPaymentAmount)})
                  </span>
                </div>
                <input
                  id="emi-dp"
                  type="range"
                  min={10}
                  max={50}
                  step={5}
                  value={downPaymentPercent}
                  onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                  <span>10%</span>
                  <span>30%</span>
                  <span>50%</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-bold text-slate-900">
                  <label htmlFor="emi-rate" className="flex items-center gap-1.5">
                    <Percent className="w-4 h-4 text-amber-600" /> Interest Rate (p.a.)
                  </label>
                  <span className="text-sm text-slate-900 font-bold">{interestRate}%</span>
                </div>
                <input
                  id="emi-rate"
                  type="range"
                  min={7.0}
                  max={12.0}
                  step={0.1}
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                  <span>7.0%</span>
                  <span>9.5%</span>
                  <span>12.0%</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-bold text-slate-900">
                  <label htmlFor="emi-tenure" className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-amber-600" /> Loan Tenure
                  </label>
                  <span className="text-sm text-slate-900 font-bold">{tenureYears} Years</span>
                </div>
                <input
                  id="emi-tenure"
                  type="range"
                  min={5}
                  max={30}
                  step={1}
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                  <span>5 Years</span>
                  <span>15 Years</span>
                  <span>30 Years</span>
                </div>
              </div>
            </div>

            {/* Output Card */}
            <div className="lg:col-span-5 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-amber-500/30 shadow-xl space-y-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-amber-400 font-extrabold block mb-1">
                  Indicative Monthly EMI
                </span>
                <div className="text-3xl sm:text-4xl font-extrabold font-serif text-white">
                  ₹{computedMetrics.emi.toLocaleString('en-IN')}{' '}
                  <span className="text-xs font-sans text-slate-300 font-normal">/ month</span>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-300">Principal: {computedMetrics.principalShare}%</span>
                  <span className="text-amber-400">Interest: {computedMetrics.interestShare}%</span>
                </div>
                <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden flex border border-slate-700">
                  <div
                    style={{ width: `${computedMetrics.principalShare}%` }}
                    className="bg-emerald-500 h-full transition-all duration-300"
                  />
                  <div
                    style={{ width: `${computedMetrics.interestShare}%` }}
                    className="bg-amber-500 h-full transition-all duration-300"
                  />
                </div>
              </div>

              <div className="space-y-2.5 text-xs pt-2 border-t border-slate-800">
                <div className="flex justify-between text-slate-300">
                  <span>Estimated Loan Amount:</span>
                  <span className="font-bold text-white">{formatINR(computedMetrics.loanAmount)}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Total Interest Payable:</span>
                  <span className="font-bold text-amber-300">{formatINR(computedMetrics.totalInterest)}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Total Payment (Principal + Interest):</span>
                  <span className="font-bold text-white">{formatINR(computedMetrics.totalPayment)}</span>
                </div>
              </div>

              <div className="pt-2 space-y-3">
                <a
                  href="#contact"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Discuss Home Loan &amp; Pricing Terms</span>
                </a>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  Figures are indicative estimates only and exclude stamp duty, registration, GST, floor rise, parking, and maintenance charges.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
