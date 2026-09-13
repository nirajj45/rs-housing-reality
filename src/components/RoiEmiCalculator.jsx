import React, { useState, useMemo } from 'react';
import { Calculator, TrendingUp, IndianRupee, Percent, Calendar, ShieldCheck, Download, Sparkles } from 'lucide-react';

export default function RoiEmiCalculator() {
  const [activeMode, setActiveMode] = useState('emi'); // 'emi' | 'roi'

  // EMI Calculator Inputs (Charholi typical values)
  const [propertyPrice, setPropertyPrice] = useState(4500000); // ₹45 Lakhs default
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  // ROI Calculator Inputs
  const [annualAppreciationRate, setAnnualAppreciationRate] = useState(8.5); // 8.5% CAGR Charholi
  const [monthlyRentalYield, setMonthlyRentalYield] = useState(4.5); // 4.5%

  // EMI Computations
  const computedMetrics = useMemo(() => {
    const downPaymentAmount = (propertyPrice * downPaymentPercent) / 100;
    const loanAmount = propertyPrice - downPaymentAmount;
    const monthlyRate = interestRate / 12 / 100;
    const totalMonths = tenureYears * 12;

    let emi = 0;
    if (monthlyRate > 0) {
      emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1);
    } else {
      emi = loanAmount / totalMonths;
    }

    const totalPayment = emi * totalMonths;
    const totalInterest = totalPayment - loanAmount;
    const principalShare = ((loanAmount / totalPayment) * 100).toFixed(1);
    const interestShare = ((totalInterest / totalPayment) * 100).toFixed(1);

    return {
      downPaymentAmount,
      loanAmount,
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalPayment: Math.round(totalPayment),
      principalShare,
      interestShare,
    };
  }, [propertyPrice, downPaymentPercent, interestRate, tenureYears]);

  // ROI Computations
  const computedRoi = useMemo(() => {
    const futureVal5Yr = propertyPrice * Math.pow(1 + annualAppreciationRate / 100, 5);
    const futureVal10Yr = propertyPrice * Math.pow(1 + annualAppreciationRate / 100, 10);
    const capitalGain5Yr = futureVal5Yr - propertyPrice;
    const estAnnualRent = (propertyPrice * monthlyRentalYield) / 100;
    const estMonthlyRent = estAnnualRent / 12;

    return {
      futureVal5Yr: Math.round(futureVal5Yr),
      futureVal10Yr: Math.round(futureVal10Yr),
      capitalGain5Yr: Math.round(capitalGain5Yr),
      estMonthlyRent: Math.round(estMonthlyRent),
      estAnnualRent: Math.round(estAnnualRent),
    };
  }, [propertyPrice, annualAppreciationRate, monthlyRentalYield]);

  const formatINR = (val) => {
    if (val >= 10000000) {
      return `₹${(val / 10000000).toFixed(2)} Cr`;
    } else if (val >= 100000) {
      return `₹${(val / 100000).toFixed(2)} Lakhs`;
    }
    return `₹${val.toLocaleString('en-IN')}`;
  };

  return (
    <section id="calculator" className="py-20 bg-mesh-fresh relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="inline-flex items-center gap-1.5 text-amber-700 text-xs font-extrabold uppercase tracking-widest bg-amber-100/80 px-3.5 py-1 rounded-full border border-amber-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" /> Financial Transparency Engine
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-slate-900">
            Charholi (Bk) Property <span className="gold-gradient-text">ROI & EMI</span> Calculator
          </h2>
          <p className="text-slate-600 text-base font-normal leading-relaxed">
            Calculate your estimated monthly EMI and 5-to-10 year capital appreciation forecast for your new builder flat purchase in Charholi Budruk, Pune.
          </p>
        </div>

        {/* Calculator Main Box */}
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-fresh border border-slate-200/90 p-6 sm:p-10">
          
          {/* Mode Switcher Tabs */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex p-1.5 rounded-2xl bg-slate-100 border border-slate-200">
              <button
                onClick={() => setActiveMode('emi')}
                className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center gap-2 ${
                  activeMode === 'emi'
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                <Calculator className="w-4 h-4 text-amber-400" />
                <span>Home Loan EMI Calculator</span>
              </button>
              <button
                onClick={() => setActiveMode('roi')}
                className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center gap-2 ${
                  activeMode === 'roi'
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span>Property ROI & Capital Growth</span>
              </button>
            </div>
          </div>

          {activeMode === 'emi' ? (
            /* EMI Calculator View */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center text-left">
              
              {/* Sliders Column */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Property Cost Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm font-bold text-slate-900">
                    <label className="flex items-center gap-1.5">
                      <IndianRupee className="w-4 h-4 text-amber-600" /> Total Property Cost
                    </label>
                    <span className="text-base text-amber-700 font-serif font-extrabold bg-amber-50 px-3 py-1 rounded-xl border border-amber-200">
                      {formatINR(propertyPrice)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={2500000}
                    max={12000000}
                    step={100000}
                    value={propertyPrice}
                    onChange={(e) => setPropertyPrice(Number(e.target.value))}
                    className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                    <span>₹25 Lakhs</span>
                    <span>₹60 Lakhs</span>
                    <span>₹1.2 Crores</span>
                  </div>
                </div>

                {/* Down Payment % Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm font-bold text-slate-900">
                    <label className="flex items-center gap-1.5">
                      <Percent className="w-4 h-4 text-amber-600" /> Down Payment
                    </label>
                    <span className="text-sm text-slate-900 font-bold">
                      {downPaymentPercent}% ({formatINR(computedMetrics.downPaymentAmount)})
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={50}
                    step={5}
                    value={downPaymentPercent}
                    onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                    className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                    <span>10%</span>
                    <span>30%</span>
                    <span>50%</span>
                  </div>
                </div>

                {/* Interest Rate Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm font-bold text-slate-900">
                    <label className="flex items-center gap-1.5">
                      <Percent className="w-4 h-4 text-amber-600" /> Home Loan Interest Rate (p.a.)
                    </label>
                    <span className="text-sm text-slate-900 font-bold">{interestRate}%</span>
                  </div>
                  <input
                    type="range"
                    min={7.0}
                    max={12.0}
                    step={0.1}
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                    <span>7.0%</span>
                    <span>9.5%</span>
                    <span>12.0%</span>
                  </div>
                </div>

                {/* Loan Tenure Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm font-bold text-slate-900">
                    <label className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-amber-600" /> Loan Tenure
                    </label>
                    <span className="text-sm text-slate-900 font-bold">{tenureYears} Years</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={30}
                    step={1}
                    value={tenureYears}
                    onChange={(e) => setTenureYears(Number(e.target.value))}
                    className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                    <span>5 Yrs</span>
                    <span>15 Yrs</span>
                    <span>30 Yrs</span>
                  </div>
                </div>

              </div>

              {/* Output Display Card */}
              <div className="lg:col-span-5 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-amber-500/30 shadow-2xl flex flex-col justify-between space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-widest text-amber-400 font-extrabold block mb-1">
                    ESTIMATED MONTHLY EMI
                  </span>
                  <div className="text-3xl sm:text-4xl font-extrabold font-serif gold-gradient-text">
                    ₹{computedMetrics.emi.toLocaleString('en-IN')} <span className="text-xs font-sans text-slate-300">/ month</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-3 pt-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-300">Principal: {computedMetrics.principalShare}%</span>
                    <span className="text-amber-400">Interest: {computedMetrics.interestShare}%</span>
                  </div>
                  <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden flex border border-slate-700">
                    <div
                      style={{ width: `${computedMetrics.principalShare}%` }}
                      className="bg-emerald-500 h-full transition-all duration-500"
                    />
                    <div
                      style={{ width: `${computedMetrics.interestShare}%` }}
                      className="bg-amber-500 h-full transition-all duration-500"
                    />
                  </div>
                </div>

                {/* Summary Table */}
                <div className="space-y-2.5 text-xs pt-2 border-t border-slate-800">
                  <div className="flex justify-between text-slate-300">
                    <span>Loan Sanction Amount:</span>
                    <span className="font-bold text-white">{formatINR(computedMetrics.loanAmount)}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Total Interest Payable:</span>
                    <span className="font-bold text-amber-300">{formatINR(computedMetrics.totalInterest)}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Total Payment (Loan + Interest):</span>
                    <span className="font-bold text-white">{formatINR(computedMetrics.totalPayment)}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="#contact"
                    className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg transition-all"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Get Zero-Fee Bank Loan Assistance</span>
                  </a>
                </div>
              </div>

            </div>
          ) : (
            /* ROI & Appreciation Estimator View */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center text-left">
              
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <IndianRupee className="w-4 h-4 text-amber-600" /> Property Acquisition Value
                  </label>
                  <div className="text-2xl font-bold font-serif text-amber-700">
                    {formatINR(propertyPrice)}
                  </div>
                  <input
                    type="range"
                    min={2500000}
                    max={12000000}
                    step={100000}
                    value={propertyPrice}
                    onChange={(e) => setPropertyPrice(Number(e.target.value))}
                    className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm font-bold text-slate-900">
                    <span>Expected Charholi (Bk) CAGR Appreciation</span>
                    <span className="text-amber-700 font-bold">{annualAppreciationRate}% / year</span>
                  </div>
                  <input
                    type="range"
                    min={5.0}
                    max={14.0}
                    step={0.5}
                    value={annualAppreciationRate}
                    onChange={(e) => setAnnualAppreciationRate(Number(e.target.value))}
                    className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
                  />
                  <span className="text-[11px] text-slate-500 italic block">
                    *Charholi Budruk's proximity to Ring Road & Airport yields 8.0% - 10.5% historical CAGR growth.
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm font-bold text-slate-900">
                    <span>Estimated Annual Rental Yield</span>
                    <span className="text-amber-700 font-bold">{monthlyRentalYield}% p.a.</span>
                  </div>
                  <input
                    type="range"
                    min={3.0}
                    max={6.5}
                    step={0.1}
                    value={monthlyRentalYield}
                    onChange={(e) => setMonthlyRentalYield(Number(e.target.value))}
                    className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-amber-500/30 shadow-2xl space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-widest text-amber-400 font-extrabold block mb-1">
                    PROJECTED PROPERTY VALUE (5 YEARS)
                  </span>
                  <div className="text-3xl sm:text-4xl font-extrabold font-serif gold-gradient-text">
                    {formatINR(computedRoi.futureVal5Yr)}
                  </div>
                  <span className="text-xs text-emerald-400 font-bold block mt-1">
                    + {formatINR(computedRoi.capitalGain5Yr)} Capital Gain
                  </span>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-800">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-300">Projected Value (10 Years):</span>
                    <span className="text-sm font-bold text-white">{formatINR(computedRoi.futureVal10Yr)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-300">Estimated Monthly Rent:</span>
                    <span className="text-sm font-bold text-amber-300">₹{computedRoi.estMonthlyRent.toLocaleString('en-IN')} / mo</span>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-extrabold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg"
                >
                  <Download className="w-4 h-4" />
                  <span>Consult Charholi Investment Experts</span>
                </a>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
}
