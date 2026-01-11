import { useState, useCallback } from 'react';
import Autosuggest from 'react-autosuggest';
import type {
  SuggestionsFetchRequestedParams,
  SuggestionSelectedEventData,
  InputProps,
  RenderSuggestionParams
} from 'react-autosuggest';

interface Crate {
  name: string;
  description: string;
  newest_version: string;
  downloads: number;
}

interface CrateVersion {
  num: string;
  created_at: string;
}

interface SearchBoxProps {
  onCrateSelect: (crateName: string, version: string) => void;
}

export function SearchBox({ onCrateSelect }: SearchBoxProps) {
  const [value, setValue] = useState('');
  const [suggestions, setSuggestions] = useState<Crate[]>([]);
  const [selectedCrate, setSelectedCrate] = useState<Crate | null>(null);
  const [versions, setVersions] = useState<string[]>([]);
  const [selectedVersion, setSelectedVersion] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const fetchSuggestions = useCallback(async (query: string) => {
    if (query.length < 2) {
      setSuggestions([]);
      return;
    }

    try {
      const response = await fetch(
        `https://crates.io/api/v1/crates?page=1&per_page=10&q=${encodeURIComponent(query)}`
      );
      const data = await response.json();
      setSuggestions(data.crates || []);
    } catch (error) {
      console.error('Error fetching crates:', error);
      setSuggestions([]);
    }
  }, []);

  const fetchVersions = useCallback(async (crateName: string) => {
    try {
      setIsLoading(true);
      const response = await fetch(
        `https://crates.io/api/v1/crates/${encodeURIComponent(crateName)}/versions`
      );
      const data = await response.json();
      const versionList = (data.versions || []).map((v: CrateVersion) => v.num);
      setVersions(versionList);
      if (versionList.length > 0) {
        setSelectedVersion(versionList[0]);
      }
    } catch (error) {
      console.error('Error fetching versions:', error);
      setVersions([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const onSuggestionsFetchRequested = useCallback(
    ({ value: query }: SuggestionsFetchRequestedParams) => {
      fetchSuggestions(query);
    },
    [fetchSuggestions]
  );

  const onSuggestionsClearRequested = useCallback(() => {
    setSuggestions([]);
  }, []);

  const onSuggestionSelected = useCallback(
    (_: React.FormEvent, { suggestion }: SuggestionSelectedEventData<Crate>) => {
      setSelectedCrate(suggestion);
      setValue(suggestion.name);
      fetchVersions(suggestion.name);
    },
    [fetchVersions]
  );

  const getSuggestionValue = (suggestion: Crate) => suggestion.name;

  const renderSuggestion = (suggestion: Crate, { isHighlighted }: RenderSuggestionParams) => (
    <div className={`suggestion-content ${isHighlighted ? 'highlighted' : ''}`}>
      <span className="suggestion-name">{suggestion.name}</span>
      <span className="suggestion-description">{suggestion.description}</span>
    </div>
  );

  const inputProps: InputProps<Crate> = {
    placeholder: 'Type a crate name (e.g: rand)',
    value,
    onChange: (_, { newValue }) => setValue(newValue),
    autoCapitalize: 'none',
    autoCorrect: 'off',
  };

  const handleVisualize = () => {
    if (selectedCrate && selectedVersion) {
      onCrateSelect(selectedCrate.name, selectedVersion);
    }
  };

  const canVisualize = selectedCrate && selectedVersion && !isLoading;

  return (
    <div className="container content-search-container">
      <div className="content-search columns is-vcentered is-mobile is-multiline is-centered">
        <div className="column" style={{ minWidth: '66.66%' }}>
          <div className="field">
            <div className="control has-icons-right">
              <Autosuggest
                suggestions={suggestions}
                onSuggestionsFetchRequested={onSuggestionsFetchRequested}
                onSuggestionsClearRequested={onSuggestionsClearRequested}
                onSuggestionSelected={onSuggestionSelected}
                getSuggestionValue={getSuggestionValue}
                renderSuggestion={renderSuggestion}
                inputProps={inputProps}
              />
            </div>
          </div>
        </div>
        <div className="column is-narrow">
          <div className="field has-addons has-addons-centered">
            <p className="control">
              <span className="select is-primary">
                <select
                  value={selectedVersion}
                  onChange={(e) => setSelectedVersion(e.target.value)}
                  disabled={versions.length === 0 || isLoading}
                >
                  {versions.length === 0 ? (
                    <option value="">Select version</option>
                  ) : (
                    versions.map((version) => (
                      <option key={version} value={version}>
                        {version}
                      </option>
                    ))
                  )}
                </select>
              </span>
            </p>
            <p className="control">
              <button
                className="button is-primary"
                onClick={handleVisualize}
                disabled={!canVisualize}
              >
                Visualize
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
