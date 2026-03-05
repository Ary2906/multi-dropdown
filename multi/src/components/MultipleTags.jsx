import React  from 'react';
import { useState } from 'react';
import styles from './MultipleTags.module.css';

function MultipleTags() {

  const [formData, setFormData] = useState({
    tags: [],
    customTagInput: '',
    // dropdownValue: ''
  });
  
  const DROPDOWN_TAGS = [
    'urgent',
    'high-priority',
    'medium-priority',
    'low-priority',
    'frontend',
    'backend',
    'database',
    'api',
    'testing',
    'documentation',
    'bug-fix',
    'feature',
    'enhancement',
    'refactoring',
    'important',
    'critical'
  ];

  const handleTagFromDropdown = (tag) => {
    if (tag && !formData.tags.includes(tag)) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tag],
        // dropdownValue: ''
      }));
    }
  };

  const handleAddCustomTag = () => {
    const customTag = formData.customTagInput.trim();
    if (customTag && !formData.tags.includes(customTag)) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, customTag],
        customTagInput: ''
      }));
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

    return (
        <>
            <div>MultipleTags</div>
            <div className={styles.formContainer}>
                <div className={styles.formGroup}>
                    <label>Tags</label>

                    <div className={styles.tagsSection}>
                        {/* Dropdown Tag Selection */}
                        <div className={styles.dropdownTagSection}>
                            <label className={styles.tagsLabel}>Quick Select Tags:</label>
                            <select
                                // value={formData.dropdownValue}
                                value=""
                                onChange={(e) => handleTagFromDropdown(e.target.value)}
                                className={styles.tagDropdown}>
                            
                                <option value="">Choose a tag from list...</option>
                                {DROPDOWN_TAGS.map(tag => (
                                   <option key={tag} value={tag} style={formData.tags.includes(tag) ? { backgroundColor: 'lightgray', color: 'black' } : {}}>
                                        {tag}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Custom Tag Input */}
                        <div className={styles.customTagInput}>
                            <label className={styles.tagsLabel}>Add Custom Tag:</label>
                            <div className={styles.inputGroup}>
                                <input
                                    type="text"
                                    value={formData.customTagInput}
                                    onChange={(e) => setFormData(prev => ({ ...prev, customTagInput: e.target.value }))}
                                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddCustomTag())}
                                    placeholder="Type custom tag and press Enter"
                                    className={styles.customTagInputField}
                                />
                                <button
                                    type="button"
                                    onClick={handleAddCustomTag}
                                    className={styles.btnAddTag}
                                >
                                    Add
                                </button>
                            </div>
                        </div>

                        {/* Selected Tags Display */}
                        {formData.tags.length > 0 && (
                            <div className={styles.selectedTagsDisplay}>
                                <label className={styles.tagsLabel}>Selected Tags:</label>
                                <div className={styles.selectedTags}>
                                    {formData.tags.map(tag => (
                                        <div key={tag} className={styles.tagChip}>
                                            <span>{tag}</span>
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveTag(tag)}
                                                className={styles.btnRemoveTag}>
                                                
                                            
                                                ×
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <button onClick={() => console.log(formData.tags)}>submit</button>
        </>
    )
}

export default MultipleTags;