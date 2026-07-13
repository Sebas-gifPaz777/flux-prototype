import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

export default function ResultsRadar({ data, dataT1 }) {
  return (
    <div className="radar-wrapper">
      <ResponsiveContainer width="100%" height={360}>
        <RadarChart data={data} margin={{ top: 24, bottom: 24, left: 0, right: 0 }}>
          <PolarGrid stroke="#c8c1bc" />
          <PolarAngleAxis dataKey="name" tick={{ fill: '#4a423d', fontSize: 12 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tickCount={6} tick={{ fill: '#8b7d72', fontSize: 11 }} />
          <Tooltip wrapperStyle={{ borderRadius: 12, borderColor: '#d8ccc0' }} />
          <Radar
            name="T0"
            dataKey="score"
            stroke="#7d5a45"
            fill="#9f7a61"
            fillOpacity={0.36}
          />
          {dataT1 && (
            <Radar
              name="T1"
              dataKey="scoreT1"
              stroke="#43635c"
              fill="#5e8d83"
              fillOpacity={0.28}
            />
          )}
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}
