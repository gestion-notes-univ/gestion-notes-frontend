const methodLabels = {
  GET: 'get',
  POST: 'post',
  PUT: 'put',
  DELETE: 'delete',
}

export default function EndpointList({ endpoints }) {
  return (
    <div className="endpoint-list">
      {endpoints.map((endpoint) => (
        <div className="endpoint-row" key={`${endpoint.method}-${endpoint.path}`}>
          <span className={`method ${methodLabels[endpoint.method]}`}>{endpoint.method}</span>
          <code>{endpoint.path}</code>
          <span className="role-badge">{endpoint.role}</span>
        </div>
      ))}
    </div>
  )
}
