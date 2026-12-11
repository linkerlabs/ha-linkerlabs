"""The name the panel shows for a board (core/display_name.py): unique whatever the firmware sends."""

from __future__ import annotations

import pytest

from custom_components.linkerlabs.core.display_name import device_display_name, mac_tail

MAC_A = "88:f1:55:92:c2:d4"
MAC_B = "88:f1:55:93:4f:c8"


def test_the_tail_is_the_six_characters_esphome_adds_to_the_hostname():
    assert mac_tail(MAC_A) == "92C2D4"
    assert mac_tail("88F15592C2D4") == "92C2D4"


def test_two_boards_of_one_brand_get_two_names():
    """The case seen on the rig: both devices are called "Hisense - OpenHVAC"."""
    a = device_display_name(None, "Hisense - OpenHVAC", MAC_A)
    b = device_display_name(None, "Hisense - OpenHVAC", MAC_B)
    assert a == "Hisense - OpenHVAC 92C2D4"
    assert b == "Hisense - OpenHVAC 934FC8"
    assert a != b


@pytest.mark.parametrize(
    "name",
    ["OpenHVAC 92C2D4", "OpenHVAC 92c2d4", "openhvac-92c2d4", "Hisense - OpenHVAC 92C2D4"],
)
def test_a_name_that_already_carries_the_tail_is_left_alone(name):
    assert device_display_name(None, name, MAC_A) == name


def test_the_users_own_name_always_wins_and_gets_nothing_added():
    assert device_display_name("Living room AC", "Hisense - OpenHVAC", MAC_A) == "Living room AC"
    assert device_display_name("  Attic  ", None, MAC_A) == "Attic"


@pytest.mark.parametrize("name", [None, "", "   "])
def test_no_name_at_all_still_gives_a_unique_one(name):
    assert device_display_name(None, name, MAC_A) == "OpenHVAC 92C2D4"


def test_a_blank_user_name_is_ignored():
    assert device_display_name("  ", "Hisense - OpenHVAC", MAC_A) == "Hisense - OpenHVAC 92C2D4"
