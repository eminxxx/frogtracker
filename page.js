"use client"

import { useMemo, useState } from "react"

export default function FrogTracker() {

  const [activePage, setActivePage] =
    useState("dashboard")

  /* ---------------- VEHICLES ---------------- */

  const [vehicles, setVehicles] =
    useState([
      {
        id: 1,
        name: "Mule",
        amount: 4500,
        capacity: 10000,
      },
      {
        id: 2,
        name: "Bison",
        amount: 2000,
        capacity: 8000,
      },
      {
        id: 3,
        name: "Sultan RS",
        amount: 500,
        capacity: 1500,
      },
      {
        id: 4,
        name: "Burrito",
        amount: 300,
        capacity: 1200,
      },
    ])

  /* ---------------- ROUTES ---------------- */

  const [routes, setRoutes] =
    useState([
      {
        id: 1,
        name: "Straßendealer",
        price: 26000,
        min: 1,
        max: 10,
      },
      {
        id: 2,
        name: "Clubbesitzer",
        price: 31200,
        min: 10,
        max: 25,
      },
      {
        id: 3,
        name: "Großhändler",
        price: 36400,
        min: 25,
        max: 50,
      },
      {
        id: 4,
        name: "Kartell-Kontakt",
        price: 44200,
        min: 50,
        max: 100,
      },
    ])

  const [selectedRoute, setSelectedRoute] =
    useState(1)

  /* ---------------- DEDUCTIONS ---------------- */

  const [deductions, setDeductions] =
    useState([
      {
        id: 1,
        name: "Geldwäsche",
        percent: 10,
        enabled: true,
      },
      {
        id: 2,
        name: "Abgabe",
        percent: 15,
        enabled: true,
      },
      {
        id: 3,
        name: "Logistik",
        percent: 5,
        enabled: false,
      },
    ])

  /* ---------------- CALCULATIONS ---------------- */

  const totalEphi = useMemo(() => {

    return vehicles.reduce((acc, v) => {
      return acc + Number(v.amount || 0)
    }, 0)

  }, [vehicles])

  const selectedRouteData =
    routes.find(
      (route) =>
        route.id === selectedRoute
    )

  const totalValue = Math.floor(
    (totalEphi / 50) *
      (selectedRouteData?.price || 0)
  )

  const totalDeductionPercent =
    deductions
      .filter((d) => d.enabled)
      .reduce((acc, d) => {
        return (
          acc + Number(d.percent || 0)
        )
      }, 0)

  const deductionAmount = Math.floor(
    (totalValue *
      totalDeductionPercent) /
      100
  )

  const finalAmount =
    totalValue - deductionAmount

  /* ---------------- FUNCTIONS ---------------- */

  function addVehicle() {

    setVehicles((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: "Neues Fahrzeug",
        amount: 0,
        capacity: 1000,
      },
    ])
  }

  function removeVehicle(id) {

    setVehicles((prev) =>
      prev.filter((v) => v.id !== id)
    )
  }

  function updateVehicle(
    id,
    field,
    value
  ) {

    setVehicles((prev) =>
      prev.map((vehicle) =>
        vehicle.id === id
          ? {
              ...vehicle,
              [field]:
                field === "name"
                  ? value
                  : Number(value),
            }
          : vehicle
      )
    )
  }

  function updateRoutePrice(
    id,
    value
  ) {

    setRoutes((prev) =>
      prev.map((route) =>
        route.id === id
          ? {
              ...route,
              price: Number(value),
            }
          : route
      )
    )
  }

  function updateDeduction(
    id,
    field,
    value
  ) {

    setDeductions((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              [field]:
                field === "enabled"
                  ? value
                  : field === "name"
                  ? value
                  : Number(value),
            }
          : item
      )
    )
  }

  return (
    <main className="min-h-screen bg-[#08111f] text-white flex overflow-hidden">

      {/* BACKGROUND */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,#00ff6a18,transparent_35%)] pointer-events-none" />

      {/* SIDEBAR */}
      <aside className="w-[210px] bg-[#0b1422]/95 border-r border-white/[0.05] p-4 flex flex-col justify-between">

        <div>

          {/* LOGO */}
          <div className="mb-8">

            <div className="flex items-center gap-2">

              <div className="text-4xl">
                🐸
              </div>

              <div>

                <h1 className="text-[28px] font-black leading-none text-[#89ff3f]">
                  FROG
                </h1>

                <h1 className="text-[22px] font-black leading-none">
                  TRACKER
                </h1>

              </div>

            </div>

            <p className="text-gray-400 tracking-[3px] text-[10px] mt-2">
              GTA RP FARMING
            </p>

            <p className="text-[#89ff3f] text-[11px] mt-1">
              - By Enzo Ferraro
            </p>

          </div>

          {/* NAVIGATION */}
          <div className="space-y-3">

            <SidebarButton
              title="🏠 Dashboard"
              active={
                activePage === "dashboard"
              }
              onClick={() =>
                setActivePage("dashboard")
              }
            />

            <SidebarButton
              title="🚚 Fahrzeuge"
              active={
                activePage === "vehicles"
              }
              onClick={() =>
                setActivePage("vehicles")
              }
            />

            <SidebarButton
              title="🧪 Verarbeiter"
              active={
                activePage ===
                "processing"
              }
              onClick={() =>
                setActivePage("processing")
              }
            />

            <SidebarButton
              title="💰 Rechner"
              active={
                activePage ===
                "calculator"
              }
              onClick={() =>
                setActivePage("calculator")
              }
            />

            <SidebarButton
              title="📈 Statistiken"
              active={
                activePage === "stats"
              }
              onClick={() =>
                setActivePage("stats")
              }
            />

            <SidebarButton
              title="⏰ Timer"
              active={
                activePage === "timer"
              }
              onClick={() =>
                setActivePage("timer")
              }
            />

          </div>

        </div>

        {/* FOOTER */}
        <div className="bg-white/[0.03] border border-white/[0.05] rounded-[20px] p-4">

          <div className="text-[#89ff3f] text-2xl mb-2">
            🐸
          </div>

          <h2 className="font-bold text-lg">
            Guten Abend!
          </h2>

          <p className="text-gray-400 text-sm mt-2">
            Bleib effizient und maximiere deinen Gewinn.
          </p>

        </div>

      </aside>

      {/* CONTENT */}
      <section className="flex-1 p-4 overflow-auto">

        {/* DASHBOARD */}
        {activePage === "dashboard" && (
          <>

            {/* HEADER */}
            <div className="flex justify-between items-start mb-4">

              <div>

                <h1 className="text-[48px] font-black leading-none">
                  Dashboard
                </h1>

                <p className="text-gray-400 mt-1">
                  Übersicht deiner Verarbeitung 🐸
                </p>

              </div>

              <div className="bg-white/[0.04] border border-white/[0.06] rounded-[22px] px-5 py-4">

                <div className="text-3xl font-black">
                  20:47 Uhr
                </div>

                <div className="text-gray-400 text-sm mt-1">
                  24. Mai 2024
                </div>

              </div>

            </div>

            {/* TOP CARDS */}
            <div className="grid grid-cols-4 gap-4 mb-4">

              <TopCard
                color="green"
                title="Gesamtmenge"
                value={totalEphi.toLocaleString("de-DE")}
                sub="Ephi"
              />

              <TopCard
                color="purple"
                title="Aktive Route"
                value={
                  selectedRouteData?.name
                }
                sub={`${selectedRouteData?.price.toLocaleString("de-DE")} € / 50`}
              />

              <TopCard
                color="yellow"
                title="Gesamtwert"
                value={formatMoney(totalValue)}
                sub="Vor Abzügen"
              />

              <TopCard
                color="blue"
                title="Auszahlung"
                value={formatMoney(finalAmount)}
                sub={`-${totalDeductionPercent}%`}
              />

            </div>

            {/* MAIN GRID */}
            <div className="grid grid-cols-[0.9fr_1fr_0.7fr] gap-4 items-start">

              {/* LEFT = FAHRZEUGE */}
              <VehiclesPanel
                vehicles={vehicles}
                updateVehicle={updateVehicle}
                removeVehicle={removeVehicle}
                addVehicle={addVehicle}
              />

              {/* CENTER */}
              <div className="space-y-4">

                {/* ROUTEN */}
                <RoutesPanel
                  routes={routes}
                  selectedRoute={selectedRoute}
                  setSelectedRoute={setSelectedRoute}
                  updateRoutePrice={updateRoutePrice}
                />

                {/* WORKFLOW */}
                <WorkflowPanel />

              </div>

              {/* RIGHT = ABZÜGE */}
              <DeductionsPanel
                deductions={deductions}
                updateDeduction={updateDeduction}
                totalValue={totalValue}
                totalDeductionPercent={totalDeductionPercent}
                deductionAmount={deductionAmount}
                finalAmount={finalAmount}
              />

            </div>

          </>
        )}

        {/* VEHICLES PAGE */}
        {activePage === "vehicles" && (

          <VehiclesPanel
            vehicles={vehicles}
            updateVehicle={updateVehicle}
            removeVehicle={removeVehicle}
            addVehicle={addVehicle}
          />

        )}

        {/* PROCESSING */}
        {activePage === "processing" && (
          <WorkflowPanel />
        )}

        {/* CALCULATOR */}
        {activePage === "calculator" && (

          <DeductionsPanel
            deductions={deductions}
            updateDeduction={updateDeduction}
            totalValue={totalValue}
            totalDeductionPercent={totalDeductionPercent}
            deductionAmount={deductionAmount}
            finalAmount={finalAmount}
          />

        )}

        {/* STATS */}
        {activePage === "stats" && (
          <StatsPanel />
        )}

        {/* TIMER */}
        {activePage === "timer" && (
          <TimerPanel />
        )}

      </section>

    </main>
  )
}

/* ---------------- UI ---------------- */

function SidebarButton({
  title,
  active,
  onClick,
}) {

  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 border ${
        active
          ? "bg-gradient-to-r from-[#89ff3f] to-[#58c530] text-black border-[#89ff3f]"
          : "bg-white/[0.03] border-white/[0.05] hover:bg-white/[0.05]"
      }`}
    >

      <span className="font-bold">
        {title}
      </span>

    </button>
  )
}

function Panel({ children }) {

  return (
    <div className="bg-[linear-gradient(180deg,rgba(22,30,48,0.96)_0%,rgba(10,14,24,0.98)_100%)] border border-white/[0.06] rounded-[24px] p-4 shadow-[0_0_50px_rgba(0,0,0,0.35)]">
      {children}
    </div>
  )
}

function TopCard({
  title,
  value,
  sub,
  color,
}) {

  const colors = {
    green: "text-[#89ff3f]",
    purple: "text-[#bb86ff]",
    yellow: "text-[#ffd54a]",
    blue: "text-[#4fa3ff]",
  }

  return (
    <div className="bg-[linear-gradient(180deg,rgba(22,30,48,0.96)_0%,rgba(10,14,24,0.98)_100%)] border border-white/[0.06] rounded-[24px] p-5">

      <div className="text-gray-400 text-xs uppercase">
        {title}
      </div>

      <div className={`text-[34px] font-black mt-3 ${colors[color]}`}>
        {value}
      </div>

      <div className="text-gray-400 mt-2 text-sm">
        {sub}
      </div>

    </div>
  )
}

/* ---------------- VEHICLES ---------------- */

function VehiclesPanel({
  vehicles,
  updateVehicle,
  removeVehicle,
  addVehicle,
}) {

  return (
    <Panel>

      <div className="flex justify-between items-center border-b border-white/[0.05] pb-3 mb-3">

        <h2 className="text-2xl font-black">
          🚚 Fahrzeuge
        </h2>

        <button
          onClick={addVehicle}
          className="bg-[#89ff3f] text-black font-black px-4 py-2 rounded-xl"
        >
          +
        </button>

      </div>

      <div className="space-y-2">

        {vehicles.map((vehicle) => (

          <VehicleCard
            key={vehicle.id}
            vehicle={vehicle}
            updateVehicle={updateVehicle}
            removeVehicle={removeVehicle}
          />

        ))}

      </div>

    </Panel>
  )
}

function VehicleCard({
  vehicle,
  updateVehicle,
  removeVehicle,
}) {

  const percent = Math.floor(
    (vehicle.amount /
      vehicle.capacity) *
      100 || 0
  )

  return (
    <div className="bg-white/[0.03] border border-white/[0.05] rounded-[18px] p-3">

      <div className="grid grid-cols-[1fr_60px_70px_34px] gap-2 items-center">

        <div>

          <input
            value={vehicle.name}
            onChange={(e) =>
              updateVehicle(
                vehicle.id,
                "name",
                e.target.value
              )
            }
            className="w-full bg-transparent outline-none text-[18px] font-black"
          />

          <div className="text-gray-400 text-[11px] mt-1">

            Kapazität:

            <input
              type="number"
              value={vehicle.capacity}
              onChange={(e) =>
                updateVehicle(
                  vehicle.id,
                  "capacity",
                  e.target.value
                )
              }
              className="bg-transparent ml-1 w-[55px] outline-none"
            />

          </div>

        </div>

        <div>

          <input
            type="number"
            value={vehicle.amount}
            onChange={(e) =>
              updateVehicle(
                vehicle.id,
                "amount",
                e.target.value
              )
            }
            className="bg-transparent outline-none text-[20px] font-black text-[#89ff3f] w-full"
          />

        </div>

        <div>

          <div className="w-full h-2 bg-black/30 rounded-full overflow-hidden">

            <div
              className="h-2 bg-[#89ff3f] rounded-full"
              style={{
                width: `${percent}%`,
              }}
            />

          </div>

          <div className="text-[#89ff3f] font-black mt-1 text-[11px]">
            {percent}%
          </div>

        </div>

        <button
          onClick={() =>
            removeVehicle(vehicle.id)
          }
          className="bg-red-500/10 hover:bg-red-500 hover:text-white text-red-400 rounded-lg py-1 text-sm"
        >
          ✕
        </button>

      </div>

    </div>
  )
}

/* ---------------- ROUTES ---------------- */

function RoutesPanel({
  routes,
  selectedRoute,
  setSelectedRoute,
  updateRoutePrice,
}) {

  return (
    <Panel>

      <h2 className="text-2xl font-black border-b border-white/[0.05] pb-3 mb-3">
        🛣️ Routen
      </h2>

      <div className="grid grid-cols-2 gap-3">

        {routes.map((route) => (

          <button
            key={route.id}
            onClick={() =>
              setSelectedRoute(route.id)
            }
            className={`rounded-[18px] border p-3 text-left ${
              selectedRoute === route.id
                ? "border-[#89ff3f] bg-[#89ff3f]/10"
                : "border-white/[0.05] bg-white/[0.03]"
            }`}
          >

            <div className="text-lg font-black">
              {route.name}
            </div>

            <div className="text-gray-400 text-xs mt-1">
              {route.min}-
              {route.max} Kisten
            </div>

            <input
              type="number"
              value={route.price}
              onChange={(e) =>
                updateRoutePrice(
                  route.id,
                  e.target.value
                )
              }
              onClick={(e) =>
                e.stopPropagation()
              }
              className="w-full mt-2 bg-[#0f1a2d] border border-white/[0.06] rounded-xl px-3 py-2 outline-none font-black text-[#89ff3f]"
            />

          </button>

        ))}

      </div>

    </Panel>
  )
}

/* ---------------- WORKFLOW ---------------- */

function WorkflowPanel() {

  return (
    <Panel>

      <h2 className="text-2xl font-black border-b border-white/[0.05] pb-3 mb-3">
        🧪 Workflow
      </h2>

      <div className="space-y-3">

        <WorkflowItem
          step="1"
          title="Froschhaut"
        />

        <WorkflowItem
          step="2"
          title="Ephi Extrakt"
        />

        <WorkflowItem
          step="3"
          active
          title="Ephi"
        />

        <WorkflowItem
          step="4"
          title="Laborverkauf"
        />

      </div>

    </Panel>
  )
}

function WorkflowItem({
  step,
  title,
  active,
}) {

  return (
    <div className="flex gap-3 items-center">

      <div className={`min-w-[36px] h-[36px] rounded-full flex items-center justify-center font-black ${
        active
          ? "bg-[#ffd54a] text-black"
          : "bg-[#89ff3f] text-black"
      }`}>
        {step}
      </div>

      <div className={`font-black text-lg ${
        active
          ? "text-[#ffd54a]"
          : "text-white"
      }`}>
        {title}
      </div>

    </div>
  )
}

/* ---------------- DEDUCTIONS ---------------- */

function DeductionsPanel({
  deductions,
  updateDeduction,
  totalValue,
  totalDeductionPercent,
  deductionAmount,
  finalAmount,
}) {

  return (
    <Panel>

      <h2 className="text-2xl font-black border-b border-white/[0.05] pb-3 mb-3">
        📉 Abzüge
      </h2>

      <div className="space-y-3">

        {deductions.map((item) => (

          <div
            key={item.id}
            className="bg-white/[0.03] border border-white/[0.05] rounded-[18px] p-3"
          >

            <div className="flex justify-between items-center">

              <div className="flex items-center gap-3">

                <input
                  type="checkbox"
                  checked={item.enabled}
                  onChange={(e) =>
                    updateDeduction(
                      item.id,
                      "enabled",
                      e.target.checked
                    )
                  }
                />

                <input
                  value={item.name}
                  onChange={(e) =>
                    updateDeduction(
                      item.id,
                      "name",
                      e.target.value
                    )
                  }
                  className="bg-transparent outline-none font-bold"
                />

              </div>

              <div className="flex items-center gap-2">

                <input
                  type="number"
                  value={item.percent}
                  onChange={(e) =>
                    updateDeduction(
                      item.id,
                      "percent",
                      e.target.value
                    )
                  }
                  className="w-[70px] bg-[#0f1a2d] border border-white/[0.06] rounded-xl px-3 py-2 outline-none text-red-400 font-black"
                />

                <div className="text-red-400 font-black">
                  %
                </div>

              </div>

            </div>

          </div>

        ))}

      </div>

      <div className="border-t border-white/[0.05] mt-4 pt-4 space-y-3">

        <div className="flex justify-between">

          <div className="text-gray-400">
            Gesamtwert
          </div>

          <div className="font-black">
            {formatMoney(totalValue)}
          </div>

        </div>

        <div className="flex justify-between">

          <div className="text-gray-400">
            Abzug
          </div>

          <div className="font-black text-red-400">
            -{totalDeductionPercent}%
          </div>

        </div>

        <div className="flex justify-between">

          <div className="text-gray-400">
            Verlust
          </div>

          <div className="font-black text-red-400">
            -{formatMoney(deductionAmount)}
          </div>

        </div>

        <div className="border-t border-white/[0.05] pt-4 flex justify-between items-end">

          <div className="text-lg">
            Auszahlung
          </div>

          <div className="text-[#89ff3f] text-4xl font-black">
            {formatMoney(finalAmount)}
          </div>

        </div>

      </div>

    </Panel>
  )
}

/* ---------------- STATS ---------------- */

function StatsPanel() {

  return (
    <Panel>

      <h2 className="text-2xl font-black mb-4">
        📈 Statistiken
      </h2>

      <div className="grid grid-cols-2 gap-3">

        <StatCard
          title="Heute"
          value="1.250.000 €"
        />

        <StatCard
          title="Woche"
          value="6.752.000 €"
        />

        <StatCard
          title="Monat"
          value="24.128.000 €"
        />

        <StatCard
          title="Gesamt"
          value="78.560.000 €"
        />

      </div>

    </Panel>
  )
}

function StatCard({
  title,
  value,
}) {

  return (
    <div className="bg-white/[0.03] border border-white/[0.05] rounded-[18px] p-4">

      <div className="text-gray-400 text-sm">
        {title}
      </div>

      <div className="text-2xl font-black mt-3 text-[#89ff3f]">
        {value}
      </div>

    </div>
  )
}

/* ---------------- TIMER ---------------- */

function TimerPanel() {

  return (
    <Panel>

      <h2 className="text-2xl font-black mb-4">
        ⏰ Timer
      </h2>

      <div className="grid grid-cols-2 gap-3">

        <TimerCard
          title="Respawn"
          value="05:12"
        />

        <TimerCard
          title="Verarbeiter 1"
          value="12:45"
        />

        <TimerCard
          title="Verarbeiter 2"
          value="18:32"
        />

        <TimerCard
          title="Labor"
          value="00:00"
        />

      </div>

    </Panel>
  )
}

function TimerCard({
  title,
  value,
}) {

  return (
    <div className="bg-white/[0.03] border border-white/[0.05] rounded-[18px] p-4">

      <div className="text-gray-400 text-sm">
        {title}
      </div>

      <div className="text-3xl font-black mt-3">
        {value}
      </div>

    </div>
  )
}

function formatMoney(value) {
  return value.toLocaleString("de-DE") + " €"
}