import { useState, useEffect, useCallback, useRef } from 'react';

interface Dependency {
  name: string;
  version_req: string;
  kind: string;
  optional: boolean;
}

interface CrateNode {
  id: string;
  name: string;
  version: string;
  x: number;
  y: number;
  dependencies?: Dependency[];
  expanded?: boolean;
}

interface GraphProps {
  crateName: string | null;
  crateVersion: string | null;
}

interface CrateDependency {
  crate_id: string;
  req: string;
  kind: string;
  optional: boolean;
}

export function Graph({ crateName, crateVersion }: GraphProps) {
  const [nodes, setNodes] = useState<CrateNode[]>([]);
  const [loading, setLoading] = useState(false);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });

  const fetchDependencies = useCallback(async (name: string, version: string) => {
    try {
      const response = await fetch(
        `https://crates.io/api/v1/crates/${encodeURIComponent(name)}/${encodeURIComponent(version)}/dependencies`
      );
      const data = await response.json();
      return (data.dependencies || []).filter(
        (dep: CrateDependency) => dep.kind === 'normal'
      ).map((dep: CrateDependency) => ({
        name: dep.crate_id,
        version_req: dep.req,
        kind: dep.kind,
        optional: dep.optional,
      }));
    } catch (error) {
      console.error('Error fetching dependencies:', error);
      return [];
    }
  }, []);

  const layoutNodes = useCallback((nodeList: CrateNode[]) => {
    if (nodeList.length === 0) return nodeList;

    const rootNode = nodeList[0];
    const children = nodeList.slice(1);
    const centerX = 400;
    const centerY = 100;
    const radiusX = 300;
    const radiusY = 200;

    rootNode.x = centerX;
    rootNode.y = centerY;

    children.forEach((node, index) => {
      const angle = (Math.PI / (children.length + 1)) * (index + 1);
      node.x = centerX + radiusX * Math.cos(angle - Math.PI / 2);
      node.y = centerY + radiusY + radiusY * Math.sin(angle - Math.PI / 2);
    });

    return nodeList;
  }, []);

  useEffect(() => {
    if (!crateName || !crateVersion) {
      setNodes([]);
      return;
    }

    const loadCrate = async () => {
      setLoading(true);
      setScale(1);
      setOffset({ x: 0, y: 0 });

      const dependencies = await fetchDependencies(crateName, crateVersion);

      const rootNode: CrateNode = {
        id: `${crateName}@${crateVersion}`,
        name: crateName,
        version: crateVersion,
        x: 0,
        y: 0,
        dependencies,
        expanded: true,
      };

      const childNodes: CrateNode[] = dependencies.slice(0, 10).map((dep: Dependency) => ({
        id: `${dep.name}@${dep.version_req}`,
        name: dep.name,
        version: dep.version_req,
        x: 0,
        y: 0,
        expanded: false,
      }));

      const allNodes = layoutNodes([rootNode, ...childNodes]);
      setNodes(allNodes);
      setLoading(false);
    };

    loadCrate();
  }, [crateName, crateVersion, fetchDependencies, layoutNodes]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target === containerRef.current || (e.target as HTMLElement).classList.contains('graph-vizer')) {
      isDragging.current = true;
      lastPos.current = { x: e.clientX, y: e.clientY };
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;

    const dx = e.clientX - lastPos.current.x;
    const dy = e.clientY - lastPos.current.y;

    setOffset((prev) => ({
      x: prev.x + dx,
      y: prev.y + dy,
    }));

    lastPos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setScale((prev) => Math.min(Math.max(prev * delta, 0.5), 2));
  };

  const renderConnectors = () => {
    if (nodes.length < 2) return null;

    const rootNode = nodes[0];
    const paths = nodes.slice(1).map((node) => {
      const startX = rootNode.x + 60;
      const startY = rootNode.y + 30;
      const endX = node.x + 60;
      const endY = node.y;

      const midY = (startY + endY) / 2;

      return (
        <path
          key={node.id}
          d={`M ${startX} ${startY} C ${startX} ${midY}, ${endX} ${midY}, ${endX} ${endY}`}
          fill="none"
          stroke="#dbdbdb"
          strokeWidth="2"
        />
      );
    });

    return paths;
  };

  const graphWidth = Math.max(800, ...nodes.map((n) => n.x + 150));
  const graphHeight = Math.max(600, ...nodes.map((n) => n.y + 80));

  return (
    <div className="diag-window">
      <div className="graph-tools is-hidden-touch">
        <button
          className="button is-small"
          onClick={() => setScale((s) => Math.min(s * 1.2, 2))}
          title="Zoom In"
        >
          +
        </button>
        <button
          className="button is-small"
          onClick={() => setScale((s) => Math.max(s * 0.8, 0.5))}
          title="Zoom Out"
        >
          -
        </button>
        <button
          className="button is-small"
          onClick={() => {
            setScale(1);
            setOffset({ x: 0, y: 0 });
          }}
          title="Reset"
        >
          ⟲
        </button>
      </div>
      <div
        ref={containerRef}
        className="graph-container"
        style={{ top: offset.y, left: offset.x }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
      >
        <div
          className="graph-vizer"
          style={{
            height: graphHeight,
            width: graphWidth,
            transform: `scale(${scale}, ${scale})`,
          }}
        >
          <svg
            id="svg-container"
            xmlns="http://www.w3.org/2000/svg"
            height={graphHeight}
            width={graphWidth}
          >
            {renderConnectors()}
          </svg>
          <div className="graph">
            <ul>
              {nodes.map((node, idx) => (
                <li key={node.id}>
                  <div
                    className={`graph-node ${idx === 0 ? 'root' : ''}`}
                    style={{
                      left: node.x,
                      top: node.y,
                    }}
                    onClick={() => {
                      // Navigate to crate page on click
                      if (idx !== 0) {
                        window.location.href = `/${node.name}`;
                      }
                    }}
                  >
                    <div className="node-name">{node.name}</div>
                    <div className="node-version">{node.version}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      {loading && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            color: '#7a7a7a',
          }}
        >
          Loading dependencies...
        </div>
      )}
    </div>
  );
}
