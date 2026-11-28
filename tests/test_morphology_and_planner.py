import os
import pytest
import numpy as np
from backend.app.ingestion.sample_generator import generate_all_mars_presets
from backend.app.api.routes import get_sample_datasets, load_terrain_preset, plan_path_endpoint, run_segmentation_endpoint

def test_terrain_presets_and_astar_graph():
    sample_dir = os.path.abspath("datasets/sample")
    presets = generate_all_mars_presets(sample_dir)
    all_8_presets = ["jezero", "olympus", "valles", "gale", "dunes", "chaos", "korolev", "rille"]
    for pid in all_8_presets:
        assert pid in presets, f"Preset {pid} missing from generated presets"

    # Prime samples
    get_sample_datasets()

    for pid in all_8_presets:
        rec = load_terrain_preset(pid)
        assert rec["success"] is True
        dem_id = rec["dem"]["id"]

        # Run path planner
        plan = plan_path_endpoint(dem_id, 80, 80, 200, 220)
        assert plan["success"] is True
        assert len(plan["plan"]["path_coords"]) > 0
        assert len(plan["plan"]["elevation_profile"]) > 0
        assert len(plan["plan"]["slope_profile"]) > 0
        assert len(plan["plan"]["cost_profile"]) > 0
        assert len(plan["plan"]["explored_nodes"]) > 0
        assert plan["plan"]["total_cost"] > 0.0

def test_segmentation_resampling_guarantee():
    get_sample_datasets()
    # Test offset DEM (256x256) vs Optical (512x512)
    res = run_segmentation_endpoint("sample_imagery", "sample_dem_offset", 3)
    assert res["success"] is True
    assert "segmentation_url" in res
    assert "uncertainty_url" in res

def test_dynamic_obstacle_replanning_and_security_validation():
    import json
    get_sample_datasets()
    # Baseline plan without obstacles
    base_plan = plan_path_endpoint("sample_dem", 90, 90, 200, 200)
    assert base_plan["success"] is True

    # Drop obstacle right on the path
    mid_idx = len(base_plan["plan"]["path_coords"]) // 2
    obs_pt = base_plan["plan"]["path_coords"][mid_idx]
    obstacles = json.dumps([{"r": obs_pt[0], "c": obs_pt[1], "radius": 15}])

    new_plan = plan_path_endpoint("sample_dem", 90, 90, 200, 200, obstacles=obstacles)
    assert new_plan["success"] is True
    assert len(new_plan["plan"]["path_coords"]) > 0

    # Ensure obstacle was avoided (the exact center point is not in the path)
    assert (obs_pt[0], obs_pt[1]) not in new_plan["plan"]["path_coords"]

    # Security test: malformed, NaN, and negative coordinates handled gracefully without crashing
    malformed_obs = json.dumps([{"r": "nan", "c": None, "radius": -50}, {"invalid": 123}, "not_a_dict"])
    safe_plan = plan_path_endpoint("sample_dem", 90, 90, 200, 200, obstacles=malformed_obs)
    assert safe_plan["success"] is True

