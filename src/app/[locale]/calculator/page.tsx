"use client";

import { useState, useMemo } from "react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

// Luxembourg-specific constants
const ELECTRICITY_RATE = 0.22; // €/kWh average
const FEED_IN_TARIFF = 0.1506; // €/kWh for 15 years
const COST_PER_KWP = 1500; // € per kWp installed
const CO2_PER_KWH = 0.4; // kg CO2 per kWh

const orientationFactors: Record<string, number> = {
  south: 1.0,
  east: 0.85,
  west: 0.85,
  north: 0.6,
  mixed: 0.8,
};

export default function CalculatorPage() {
  const t = useTranslations("calculator");

  const [formData, setFormData] = useState({
    monthlyBill: 150,
    homeSize: 150,
    orientation: "south",
    monthlyConsumption: 400,
    homeType: "house",
    subsidyRate: 20,
  });

  const results = useMemo(() => {
    const { monthlyBill, orientation, subsidyRate } = formData;

    // Calculate annual consumption from bill
    const annualConsumption = (monthlyBill / ELECTRICITY_RATE) * 12;

    // Recommended system size (roughly 1kWp per 1000kWh annual consumption)
    const systemSize = Math.round((annualConsumption / 1000) * 10) / 10;

    // Annual production (Luxembourg average: ~900kWh per kWp)
    const orientationFactor = orientationFactors[orientation];
    const annualProduction = systemSize * 900 * orientationFactor;

    // Savings calculations
    const selfConsumptionRate = 0.3; // 30% self-consumed
    const exportedEnergy = annualProduction * (1 - selfConsumptionRate);
    const selfConsumedEnergy = annualProduction * selfConsumptionRate;

    const savingsFromSelfConsumption = selfConsumedEnergy * ELECTRICITY_RATE;
    const feedInRevenue = exportedEnergy * FEED_IN_TARIFF;
    const annualSavings = Math.round(savingsFromSelfConsumption + feedInRevenue);

    // Installation costs
    const installCost = systemSize * COST_PER_KWP;
    const subsidyAmount = installCost * (subsidyRate / 100);
    const netCost = installCost - subsidyAmount;

    // ROI
    const roiYears = Math.round((netCost / annualSavings) * 10) / 10;

    // 25-year savings (accounting for 0.5% annual panel degradation)
    let totalSavings = 0;
    for (let year = 1; year <= 25; year++) {
      const degradationFactor = Math.pow(0.995, year - 1);
      totalSavings += annualSavings * degradationFactor;
    }
    totalSavings = Math.round(totalSavings - netCost);

    // CO2 saved
    const co2Saved = Math.round(annualProduction * CO2_PER_KWH);

    return {
      systemSize,
      annualSavings,
      installCost: Math.round(installCost),
      netCost: Math.round(netCost),
      roiYears,
      totalSavings: Math.round(totalSavings),
      co2Saved,
    };
  }, [formData]);

  const handleInputChange = (field: string, value: number | string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <>
      {/* Hero */}
      <section className="py-12 lg:py-16 bg-gradient-to-b from-primary-50 to-white">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold text-neutral-900 mb-4">
              {t("title")}
            </h1>
            <p className="text-xl text-neutral-600">{t("subtitle")}</p>
          </div>
        </Container>
      </section>

      {/* Calculator */}
      <section className="py-12 lg:py-16">
        <Container>
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Input Form */}
            <div className="bg-white rounded-2xl shadow-lg p-6 lg:p-8">
              <h2 className="text-xl font-semibold text-neutral-900 mb-6">
                Your Information
              </h2>

              <div className="space-y-6">
                {/* Monthly Bill */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    {t("inputs.bill")}
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500">
                      €
                    </span>
                    <input
                      type="range"
                      min="50"
                      max="500"
                      step="10"
                      value={formData.monthlyBill}
                      onChange={(e) =>
                        handleInputChange("monthlyBill", Number(e.target.value))
                      }
                      className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                    />
                    <div className="flex justify-between text-sm text-neutral-500 mt-1">
                      <span>€50</span>
                      <span className="font-semibold text-primary-600">
                        €{formData.monthlyBill}
                      </span>
                      <span>€500</span>
                    </div>
                  </div>
                </div>

                {/* Home Size */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    {t("inputs.homeSize")}
                  </label>
                  <input
                    type="range"
                    min="50"
                    max="400"
                    step="10"
                    value={formData.homeSize}
                    onChange={(e) =>
                      handleInputChange("homeSize", Number(e.target.value))
                    }
                    className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                  />
                  <div className="flex justify-between text-sm text-neutral-500 mt-1">
                    <span>50 m²</span>
                    <span className="font-semibold text-primary-600">
                      {formData.homeSize} m²
                    </span>
                    <span>400 m²</span>
                  </div>
                </div>

                {/* Roof Orientation */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    {t("inputs.orientation")}
                  </label>
                  <div className="grid grid-cols-5 gap-2">
                    {["south", "east", "west", "north", "mixed"].map((dir) => (
                      <button
                        key={dir}
                        type="button"
                        onClick={() => handleInputChange("orientation", dir)}
                        className={`py-2 px-3 text-sm font-medium rounded-lg border-2 transition-colors ${
                          formData.orientation === dir
                            ? "border-primary-600 bg-primary-50 text-primary-600"
                            : "border-neutral-200 text-neutral-600 hover:border-neutral-300"
                        }`}
                      >
                        {t(`orientations.${dir}`)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Subsidy Rate */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Klimabonus Subsidy
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[20, 50].map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => handleInputChange("subsidyRate", rate)}
                        className={`py-3 px-4 text-sm font-medium rounded-lg border-2 transition-colors ${
                          formData.subsidyRate === rate
                            ? "border-primary-600 bg-primary-50 text-primary-600"
                            : "border-neutral-200 text-neutral-600 hover:border-neutral-300"
                        }`}
                      >
                        {rate}% Subsidy
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl shadow-lg p-6 lg:p-8 text-white">
              <h2 className="text-xl font-semibold mb-6">{t("results.title")}</h2>

              <div className="space-y-6">
                {/* Main Result */}
                <div className="bg-white/10 rounded-xl p-6 text-center">
                  <p className="text-primary-200 text-sm mb-1">
                    {t("results.annualSavings")}
                  </p>
                  <p className="text-5xl font-bold">€{results.annualSavings}</p>
                  <p className="text-primary-200 text-sm mt-1">per year</p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 rounded-xl p-4">
                    <p className="text-primary-200 text-xs mb-1">
                      {t("results.systemSize")}
                    </p>
                    <p className="text-2xl font-bold">{results.systemSize} kWp</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4">
                    <p className="text-primary-200 text-xs mb-1">
                      {t("results.roi")}
                    </p>
                    <p className="text-2xl font-bold">
                      {results.roiYears} {t("results.years")}
                    </p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4">
                    <p className="text-primary-200 text-xs mb-1">
                      {t("results.installCost")}
                    </p>
                    <p className="text-2xl font-bold">€{results.installCost}</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4">
                    <p className="text-primary-200 text-xs mb-1">
                      {t("results.afterSubsidy")}
                    </p>
                    <p className="text-2xl font-bold">€{results.netCost}</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4">
                    <p className="text-primary-200 text-xs mb-1">
                      {t("results.totalSavings")}
                    </p>
                    <p className="text-2xl font-bold">€{results.totalSavings}</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4">
                    <p className="text-primary-200 text-xs mb-1">
                      {t("results.co2")}
                    </p>
                    <p className="text-2xl font-bold">{results.co2Saved} kg</p>
                  </div>
                </div>

                {/* CTA */}
                <div className="bg-white/10 rounded-xl p-6 text-center">
                  <p className="text-primary-100 text-sm mb-4">
                    {t("cta.description")}
                  </p>
                  <Button
                    href="/contact"
                    variant="primary"
                    size="lg"
                    className="bg-accent-500 hover:bg-accent-600 w-full"
                  >
                    {t("cta.button")}
                  </Button>
                </div>
              </div>

              <p className="text-primary-200 text-xs mt-6 text-center">
                {t("disclaimer")}
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
